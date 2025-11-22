const axios = require('axios');

const JAP_API_URL = 'https://justanotherpanel.com/api/v2';
const JAP_API_KEY = process.env.JAP_API_KEY;

const japApi = {
  async getServices() {
    try {
      const response = await axios.post(JAP_API_URL, {
        key: JAP_API_KEY,
        action: 'services'
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch services from provider');
    }
  },

  async createOrder(serviceId, link, quantity) {
    try {
      const response = await axios.post(JAP_API_URL, {
        key: JAP_API_KEY,
        action: 'add',
        service: serviceId,
        link: link,
        quantity: quantity
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to create order with provider');
    }
  },

  async getOrderStatus(orderId) {
    try {
      const response = await axios.post(JAP_API_URL, {
        key: JAP_API_KEY,
        action: 'status',
        order: orderId
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch order status from provider');
    }
  }
};

module.exports = japApi;
