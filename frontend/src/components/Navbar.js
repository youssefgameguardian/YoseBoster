import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { isAuthenticated, logout } = useAuth();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">YoseBooster</Link>
        <ul className="navbar-menu">
          <li><Link to="/" className="navbar-link">{t('nav.home')}</Link></li>
          <li><Link to="/services" className="navbar-link">{t('nav.services')}</Link></li>
          {isAuthenticated && (
            <>
              <li><Link to="/order" className="navbar-link">{t('nav.order')}</Link></li>
              <li><Link to="/dashboard" className="navbar-link">{t('nav.dashboard')}</Link></li>
            </>
          )}
          <li><Link to="/support" className="navbar-link">{t('nav.support')}</Link></li>
          {!isAuthenticated ? (
            <>
              <li><Link to="/login" className="navbar-link">{t('nav.login')}</Link></li>
              <li><Link to="/register" className="navbar-link">{t('nav.register')}</Link></li>
            </>
          ) : (
            <li>
              <button
                type="button"
                onClick={logout}
                className="navbar-link"
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {t('nav.logout')}
              </button>
            </li>
          )}
          <li className="navbar-lang">
            <button
              className={`lang-btn ${i18n.language === 'es' ? 'active' : ''}`}
              onClick={() => changeLanguage('es')}
            >
              ES
            </button>
            <button
              className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`}
              onClick={() => changeLanguage('en')}
            >
              EN
            </button>
            <button
              className={`lang-btn ${i18n.language === 'ar' ? 'active' : ''}`}
              onClick={() => changeLanguage('ar')}
            >
              AR
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
