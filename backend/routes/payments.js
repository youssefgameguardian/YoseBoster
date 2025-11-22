const express = require('express');
const router = express.Router();
const paypal = require('@paypal/checkout-server-sdk');
const Order = require('../models/Order');
const auth = require('../middleware/auth');
const japApi = require('../utils/japApi');

const environment = new paypal.core.LiveEnvironment(
  process.env.PAYPAL_CLIENT_ID,
  process.env.PAYPAL_SECRET
);
const client = new paypal.core.PayPalHttpClient(environment);

router.post('/create-paypal-order', auth, async (req, res) => {
  try {
    const { order_id } = req.body;

    const order = await Order.findById(order_id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.user_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer('return=representation');
    request.requestBody({
      intent: 'CAPTURE',
      purchase_units: [
        {
          amount: {
            currency_code: 'USD',
            value: order.price_charged.toFixed(2)
          },
          description: `${order.service_name} - ${order.quantity} units`
        }
      ]
    });

    const paypalOrder = await client.execute(request);

    order.paypal_order_id = paypalOrder.result.id;
    await order.save();

    res.json({
      id: paypalOrder.result.id
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create PayPal order',
      error: error.message
    });
  }
});

router.post('/capture-paypal-order', auth, async (req, res) => {
  try {
    const { paypal_order_id, order_id } = req.body;

    const request = new paypal.orders.OrdersCaptureRequest(paypal_order_id);
    request.requestBody({});

    const capture = await client.execute(request);

    if (capture.result.status === 'COMPLETED') {
      const order = await Order.findById(order_id);

      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      if (order.user_id.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      if (!order.provider_order_id) {
        try {
          const japResponse = await japApi.createOrder(
            order.service_id,
            order.link,
            order.quantity
          );

          if (japResponse && japResponse.order) {
            order.provider_order_id = japResponse.order.toString();
            order.status = 'Processing';
          } else {
            order.status = 'Failed';
          }
        } catch (error) {
          order.status = 'Failed';
          console.error('Failed to submit to provider:', error);
        }

        await order.save();
      }

      res.json({
        message: 'Payment completed successfully',
        order: order
      });
    } else {
      res.status(400).json({ message: 'Payment not completed' });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Failed to capture payment', error: error.message });
  }
});

module.exports = router;
