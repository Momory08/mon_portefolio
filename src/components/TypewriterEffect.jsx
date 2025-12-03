import React, { useState, useEffect } from 'react';

function TypewriterEffect({ text, speed = 100 }) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, speed);

      return () => clearTimeout(timer);
    }
  }, [currentIndex, text, speed]);

  return (
    <span className="typewriter">
      {displayedText}
      {currentIndex < text.length && <span className="cursor">|</span>}
    </span>
  );
}

export default TypewriterEffect;
