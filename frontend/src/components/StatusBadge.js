 // src/components/StatusBadge.js
import React from 'react';

const StatusBadge = ({ status }) => {
  const getStatusConfig = (status) => {
    const configs = {
      'en attente': { 
        className: 'status-pending', 
        icon: '⏳', 
        text: 'En attente' 
      },
      'validé': { 
        className: 'status-accepted', 
        icon: '✅', 
        text: 'Validé' 
      },
      'refusé': { 
        className: 'status-rejected', 
        icon: '❌', 
        text: 'Refusé' 
      }
    };
    return configs[status] || configs['en attente'];
  };

  const config = getStatusConfig(status);

  return (
    <span className={`status-badge ${config.className}`}>
      {config.icon} {config.text}
    </span>
  );
};

export default StatusBadge;