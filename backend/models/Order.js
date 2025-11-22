const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  service_id: {
    type: String,
    required: true
  },
  service_name: String,
  link: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  price_charged: {
    type: Number,
    required: true
  },
  provider_order_id: String,
  status: {
    type: String,
    default: 'Pending',
    enum: [
      'Pending',
      'Processing',
      'In progress',
      'Completed',
      'Partial',
      'Canceled',
      'Failed'
    ]
  },
  paypal_order_id: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Order', OrderSchema);
