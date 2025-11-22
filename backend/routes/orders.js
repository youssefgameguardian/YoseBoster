const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Service = require('../models/Service');
const auth = require('../middleware/auth');
const japApi = require('../utils/japApi');

router.post('/create', auth, async (req, res) => {
  try {
    const { service_id, link, quantity } = req.body;

    const service = await Service.findOne({ service_id });
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    if (quantity < service.min || quantity > service.max) {
      return res.status(400).json({
        message: `Quantity must be between ${service.min} and ${service.max}`
      });
    }

    const sellingRate = service.rate * 1.2;
    const priceCharged = (sellingRate * quantity / 1000).toFixed(2);

    const order = new Order({
      user_id: req.user._id,
      service_id,
      service_name: service.name,
      link,
      quantity,
      price_charged: parseFloat(priceCharged),
      status: 'Pending'
    });

    await order.save();

    res.json({
      order_id: order._id,
      price: parseFloat(priceCharged)
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Failed to create order', error: error.message });
  }
});

router.post('/submit/:order_id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.order_id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.user_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    if (order.provider_order_id) {
      return res.status(400).json({ message: 'Order already submitted' });
    }

    const japResponse = await japApi.createOrder(
      order.service_id,
      order.link,
      order.quantity
    );

    if (japResponse && japResponse.order) {
      order.provider_order_id = japResponse.order.toString();
      order.status = 'Processing';
      await order.save();

      res.json({
        message: 'Order submitted successfully',
        provider_order_id: order.provider_order_id
      });
    } else {
      throw new Error('Invalid response from provider');
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Failed to submit order', error: error.message });
  }
});

router.get('/history', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user_id: req.user._id }).sort({
      createdAt: -1
    });

    res.json(orders);
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Failed to fetch orders', error: error.message });
  }
});

router.get('/status/:order_id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.order_id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.user_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    if (order.provider_order_id) {
      try {
        const statusResponse = await japApi.getOrderStatus(
          order.provider_order_id
        );

        if (statusResponse && statusResponse.status) {
          order.status = statusResponse.status;
          await order.save();
        }
      } catch (error) {
        console.error('Failed to fetch status from provider:', error);
      }
    }

    res.json(order);
  } catch (error) {
    res
      .status(500)
      .json({
        message: 'Failed to fetch order status',
        error: error.message
      });
  }
});

module.exports = router;
