import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function QuenofitAnimatedMark({
  dark = false,
  className = 'h-10 w-auto',
}: {
  dark?: boolean;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const [animKey, setAnimKey] = useState(0);

  const charcoalColor = dark ? '#F8FAFC' : '#111820';
  const redColor = '#DC2626';

  const triggerHoverAnim = () => {
    if (!reducedMotion) {
      setAnimKey((prev) => prev + 1);
    }
  };

  return (
    <div
      onMouseEnter={triggerHoverAnim}
      className="inline-flex items-center"
    >
      <svg
        viewBox="0 0 120 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="QUENOFIT logo"
      >
        {/* Static "Q" Base: Upper Red Arc + Charcoal Ring + Red Tail */}
        <motion.g
          animate={animKey > 0 && !reducedMotion ? { scale: [1, 1.03, 1] } : { scale: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          style={{ transformOrigin: '52px 54px' }}
        >
          {/* Top red arc of the Q */}
          <path
            d="M21 43 C27 22, 49 12, 69 20 C75 23, 80 27, 83 32 L73 39 C68 31, 58 26, 48 27 C36 29, 27 36, 21 43 Z"
            fill={redColor}
          />
          {/* Left inner charcoal crescent */}
          <path
            d="M48 31 C31 33, 21 47, 23 63 C25 77, 37 88, 53 89 C63 90, 72 86, 78 79 L70 72 C65 77, 58 79, 51 78 C40 77, 33 68, 33 57 C33 45, 40 36, 51 34 L48 31 Z"
            fill={charcoalColor}
          />
          {/* Right lower charcoal curve of the Q */}
          <path
            d="M78 46 C80 56, 78 66, 71 73 L79 81 C87 72, 91 58, 88 43 L78 46 Z"
            fill={charcoalColor}
          />
          {/* Bottom-right red Q tail */}
          <path
            d="M57 67 L79 89 L93 89 L68 62 L57 67 Z"
            fill={redColor}
          />
        </motion.g>

        {/* Animated Nike-style Red Swoosh + Diagonal Dumbbell/Barbell coming from left */}
        <motion.g
          key={animKey}
          initial={
            animKey > 0 && !reducedMotion
              ? { x: -22, y: 10, opacity: 0.15 }
              : { x: 0, y: 0, opacity: 1 }
          }
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 20,
            mass: 0.85,
          }}
        >
          {/* Curved Nike-style red swoosh from left */}
          <path
            d="M15 47 C4 61, 6 75, 22 76 C37 77, 57 63, 79 44 L73 40 C53 56, 35 67, 23 66 C14 65, 12 57, 15 47 Z"
            fill={redColor}
          />
          {/* Charcoal shadow edge under swoosh */}
          <path
            d="M7 67 C9 75, 17 79, 28 77 C20 77, 12 73, 7 67 Z"
            fill={charcoalColor}
          />
          {/* Diagonal barbell shaft */}
          <path
            d="M28 65 L91 27 L95 33 L32 70 Z"
            fill={charcoalColor}
          />
          {/* Inner large weight plate */}
          <rect
            x="84"
            y="13"
            width="9"
            height="34"
            rx="4.5"
            transform="rotate(-31 84 13)"
            fill={charcoalColor}
          />
          {/* Outer medium weight plate */}
          <rect
            x="95"
            y="11"
            width="7.5"
            height="27"
            rx="3.75"
            transform="rotate(-31 95 11)"
            fill={charcoalColor}
          />
          {/* Barbell end collar */}
          <rect
            x="106"
            y="14"
            width="5"
            height="10"
            rx="2.5"
            transform="rotate(-31 106 14)"
            fill={charcoalColor}
          />
        </motion.g>
      </svg>
    </div>
  );
}
