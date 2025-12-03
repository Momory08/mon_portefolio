import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Loader.css';

const Loader = ({ onComplete }) => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onComplete) onComplete();
    }, 3000); // 3 secondes

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div className="loader-container">
      <div className="loader-content">
        <div className="loader-spinner">
          <div className="spinner"></div>
        </div>
        <h1 className="loader-text">
          {t('common.loading')} <span className="brand">KANDE</span>.dev…
        </h1>
      </div>
    </div>
  );
};

export default Loader;
