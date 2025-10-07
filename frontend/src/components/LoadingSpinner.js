 // src/components/LoadingSpinner.js
import React from 'react';

const LoadingSpinner = ({ message = 'Chargement...' }) => {
  return (
    <div className="loading">
      <div className="spinner"></div>
      {message}
    </div>
  );
};

export default LoadingSpinner;