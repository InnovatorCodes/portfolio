import React from 'react';

const SmoothScrollLink = ({ to, children, ...props }) => {
  const handleClick = (e) => {
    e.preventDefault();
    const targetElement = document.getElementById(to);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a href={`#${to}`} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};

export default SmoothScrollLink;
