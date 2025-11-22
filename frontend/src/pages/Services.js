import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const Services = () => {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await axios.get('/api/services');
      setServices(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load services');
      setLoading(false);
    }
  };

  const categories = [...new Set(services.map((s) => s.category))].filter(Boolean);

  const filteredServices = services.filter((service) => {
    const matchesSearch = service.name
      .toLowerCase()
      .includes(filter.toLowerCase());
    const matchesCategory =
      !categoryFilter || service.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleOrder = (serviceId) => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      navigate('/order', { state: { serviceId } });
    }
  };

  if (loading)
    return (
      <div className="loading">
        {t('loading') || 'Loading...'}
      </div>
    );
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="container">
      <h1 className="page-title">{t('services.title')}</h1>

      <div
        style={{
          marginBottom: '2rem',
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap'
        }}
      >
        <input
          type="text"
          className="form-input"
          placeholder="Search services..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ flex: 1, minWidth: '200px' }}
        />
        <select
          className="form-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          style={{ minWidth: '200px' }}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="services-grid">
        {filteredServices.map((service) => (
          <div key={service.service_id} className="service-card">
            <h3 className="service-name">{service.name}</h3>
            <div className="service-info">
              <span>
                <strong>{t('services.rate')}:</strong> ${service.selling_rate}
              </span>
              <span>
                <strong>{t('services.min')}:</strong> {service.min}
              </span>
              <span>
                <strong>{t('services.max')}:</strong> {service.max}
              </span>
              {service.category && (
                <span>
                  <strong>Category:</strong> {service.category}
                </span>
              )}
            </div>
            <button
              className="btn-primary"
              style={{ width: '100%' }}
              onClick={() => handleOrder(service.service_id)}
            >
              {t('services.order')}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
