import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import axios from 'axios';

const CreateOrder = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState('');
  const [link, setLink] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState(0);
  const [orderId, setOrderId] = useState(null);
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchServices();
    detectCurrency();
  }, []);

  useEffect(() => {
    if (location.state?.serviceId) {
      setSelectedService(location.state.serviceId);
    }
  }, [location.state]);

  useEffect(() => {
    calculatePrice();
  }, [selectedService, quantity, services]);

  const detectCurrency = () => {
    const userLang = navigator.language || navigator.userLanguage;
    if (userLang.startsWith("es") || userLang.startsWith("fr") || userLang.startsWith("ar") || userLang.startsWith("de")) {
      setCurrency("EUR");
    } else {
      setCurrency("USD");
    }
  };

  const fetchServices = async () => {
    try {
      const response = await axios.get('/api/services');
      setServices(response.data);
    } catch (err) {
      setError('Failed to load services');
    }
  };

  const calculatePrice = () => {
    if (selectedService && quantity) {
      const service = services.find((s) => s.service_id === selectedService);
      if (service) {
        const base = (parseFloat(service.selling_rate) * parseInt(quantity, 10)) / 1000;
        const convertedPrice = currency === "EUR" ? (base * 0.92) : base; // Conversión aproximada EUR
        setPrice(convertedPrice.toFixed(2));
      }
    } else {
      setPrice(0);
    }
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await axios.post('/api/orders/create', {
        service_id: selectedService,
        link,
        quantity: parseInt(quantity, 10)
      });

      setOrderId(response.data.order_id);
      setSuccess('Order created! Please proceed to payment.');
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create order');
      setLoading(false);
    }
  };

  const createPayPalOrder = async () => {
    try {
      const response = await axios.post('/api/payments/create-paypal-order', {
        order_id: orderId,
        currency
      });
      return response.data.id;
    } catch (err) {
      setError('Failed to create PayPal order');
      throw err;
    }
  };

  const onApprove = async (data) => {
    try {
      await axios.post('/api/payments/capture-paypal-order', {
        paypal_order_id: data.orderID,
        order_id: orderId
      });

      setSuccess('Payment successful! Your order has been submitted.');
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError('Payment processing failed');
    }
  };

  const selectedServiceData = services.find((s) => s.service_id === selectedService);

  return (
    <div className="container">
      <h1 className="page-title">{t('order.title')}</h1>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      {!orderId ? (
        <form onSubmit={handleCreateOrder} className="form-container">
          <div className="form-group">
            <label className="form-label">{t('order.selectService')}</label>
            <select
              className="form-select"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              required
            >
              <option value="">-- Select Service --</option>
              {services.map((service) => (
                <option key={service.service_id} value={service.service_id}>
                  {service.name}
                </option>
              ))}
            </select>
          </div>

          {selectedServiceData && (
            <div style={{ marginBottom: "1rem", color: "var(--text-secondary)" }}>
              <p>Rate: ${selectedServiceData.selling_rate} per 1000</p>
              <p>Min: {selectedServiceData.min} | Max: {selectedServiceData.max}</p>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">{t('order.link')}</label>
            <input
              type="url"
              className="form-input"
              placeholder={t('order.linkPlaceholder')}
              value={link}
              onChange={(e) => setLink(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">{t('order.quantity')}</label>
            <input
              type="number"
              className="form-input"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              min={selectedServiceData?.min || 1}
              max={selectedServiceData?.max || 1000000}
              required
            />
          </div>

          {price > 0 && (
            <div className="price-display">
              <div className="price-label">{t('order.price')}</div>
              <div className="price-value">
                {currency === "EUR" ? "€" : "$"}{price}
              </div>
            </div>
          )}

          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%' }}
            disabled={loading}
          >
            {loading ? 'Creating...' : t('order.createOrder')}
          </button>
        </form>
      ) : (
        <div className="form-container">
          <div className="price-display">
            <div className="price-label">{t('order.price')}</div>
            <div className="price-value">
              {currency === "EUR" ? "€" : "$"}{price}
            </div>
          </div>

          <PayPalScriptProvider
            options={{
              "client-id": process.env.REACT_APP_PAYPAL_CLIENT_ID, // 🔥 ahora se coge del .env
              currency: currency // 🔥 detectado automáticamente
            }}
          >
            <PayPalButtons
              createOrder={createPayPalOrder}
              onApprove={onApprove}
              onError={(err) => {
                setError('PayPal error occurred');
                console.error(err);
              }}
            />
          </PayPalScriptProvider>
        </div>
      )}
    </div>
  );
};

export default CreateOrder;