import React from 'react';
import { Parallax } from 'react-parallax';
import './ParallaxSection.css';

const ParallaxSection = ({ 
  image, 
  children, 
  strength = -500,
  className = '' 
}) => {
  return (
    <Parallax bgImage={image} strength={strength} className={`parallax-section ${className}`}>
      <div className="parallax-overlay">
        {children}
      </div>
    </Parallax>
  );
};

export default ParallaxSection;
