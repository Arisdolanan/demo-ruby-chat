import React from 'react';

const Heading = ({ 
  children, 
  level = 1, 
  className = '',
  ...props 
}) => {
  const baseClasses = 'font-bold';
  
  const levelClasses = {
    1: 'text-2xl',
    2: 'text-xl',
    3: 'text-lg'
  };
  
  const classes = `${baseClasses} ${levelClasses[level]} ${className}`;
  
  const HeadingTag = `h${level}`;
  
  return (
    <HeadingTag className={classes} {...props}>
      {children}
    </HeadingTag>
  );
};

export default Heading;