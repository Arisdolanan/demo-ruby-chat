import React from 'react';

const Input = ({ 
  placeholder, 
  value, 
  onChange, 
  type = 'text', 
  className = '',
  ...props 
}) => {
  const baseClasses = 'border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent';
  
  const classes = `${baseClasses} ${className}`;
  
  return (
    <input 
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={classes}
      {...props}
    />
  );
};

export default Input;