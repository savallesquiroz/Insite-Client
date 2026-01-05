import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

const LoadingSpinner = ({ 
  size = 'medium', 
  text = 'Loading...', 
  fullScreen = false,
  className = '' 
}) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'small': return 'h-4 w-4';
      case 'large': return 'h-12 w-12';
      case 'xlarge': return 'h-16 w-16';
      default: return 'h-8 w-8';
    }
  };

  const spinner = (
    <div className={`text-center ${className}`}>
      <FontAwesomeIcon 
        icon={faSpinner} 
        className={`animate-spin ${getSizeClasses()} text-primary mb-4`} 
      />
      {text && <p className="text-foreground">{text}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        {spinner}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-8">
      {spinner}
    </div>
  );
};

export default LoadingSpinner;
