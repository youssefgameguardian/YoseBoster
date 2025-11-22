import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

const Dashboard = () => {
  const { t } = useTranslation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('/api/orders/history');
      setOrders(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load orders');
      setLoading(false);
    }
  };

  const refreshStatus = async (orderId) => {
    try {
      const response = await axios.get(`/api/orders/status/${orderId}`);
      setOrders(
        orders.map((order) =>
          order._id === orderId ? response.data : order
        )
      );
    } catch (err) {
      console.error('Failed to refresh status:', err);
    }
  };

  const getStatusClass = (status) => {
    const statusLower = status.toLowerCase();
    if (statusLower === 'completed') return 'status-completed';
    if (statusLower === 'pending') return 'status-pending';
    if (statusLower === 'processing' || statusLower === 'in progress')
      return 'status-processing';
    if (statusLower === 'failed' || statusLower === 'canceled')
      return 'status-failed';
    return 'status-pending';
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="container">
      <h1 className="page-title">{t('dashboard.title')}</h1>

      <h2
        style={{
          marginTop: '2rem',
          marginBottom: '1rem',
          color: 'var(--primary)'
        }}
      >
        {t('dashboard.orders')}
      </h2>

      {orders.length === 0 ? (
        <div className="no-orders">{t('dashboard.noOrders')}</div>
      ) : (
        <div className="orders-table">
          <table>
            <thead>
              <tr>
                <th>{t('dashboard.service')}</th>
                <th>{t('dashboard.link')}</th>
                <th>{t('dashboard.quantity')}</th>
                <th>{t('dashboard.price')}</th>
                <th>{t('dashboard.status')}</th>
                <th>{t('dashboard.date')}</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order.service_name || order.service_id}</td>
                  <td
                    style={{
                      maxWidth: '200px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {order.link}
                  </td>
                  <td>{order.quantity}</td>
                  <td>${order.price_charged.toFixed(2)}</td>
                  <td>
                    <span
                      className={`status-badge ${getStatusClass(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <button
                      onClick={() => refreshStatus(order._id)}
                      className="btn-secondary"
                      style={{
                        padding: '0.5rem 1rem',
                        fontSize: '0.85rem'
                      }}
                    >
                      Refresh
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
