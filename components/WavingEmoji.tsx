'use client';

import React, { useState, useRef } from 'react';

const WavingEmoji = () => {
  const [shouldWave, setShouldWave] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const emojiRef = useRef(null);

  const handleMouseEnter = () => {
    setShouldWave(true);
    if (!isAnimating) {
      setIsAnimating(true);
    }
  };

  const handleMouseLeave = () => {
    setShouldWave(false);
  };

  const handleAnimationIteration = () => {
    if (!shouldWave) {
      setIsAnimating(false);
    }
  };

  return (
    <div>
      <div>
        <div
          className="inline-block cursor-pointer"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <span 
            ref={emojiRef}
            className={`inline-block text-3xl ${isAnimating ? 'animate-wave' : ''}`}
            style={{
              transformOrigin: '70% 70%'
            }}
            onAnimationIteration={handleAnimationIteration}
          >
            👋
          </span>
        </div>
      </div>

      <style>{`
        @keyframes wave {
          0% { transform: rotate(0deg); }
          10% { transform: rotate(14deg); }
          20% { transform: rotate(-8deg); }
          30% { transform: rotate(14deg); }
          40% { transform: rotate(-4deg); }
          50% { transform: rotate(10deg); }
          60% { transform: rotate(0deg); }
        }

        .animate-wave {
          animation: wave 0.6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default WavingEmoji;