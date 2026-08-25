import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface CustomCursorProps {
  cursorText?: string;
  cursorVariant?: 'default' | 'button' | 'view' | 'rfq' | 'image' | 'hidden';
}

export const CustomCursor: React.FC<CustomCursorProps> = ({
  cursorText = '',
  cursorVariant = 'default'
}) => {
  const [isTouch, setIsTouch] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Detect touch / mobile devices
    const checkTouch = () => {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 1024;
      setIsTouch(hasTouch);
      if (!hasTouch) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };

    checkTouch();
    window.addEventListener('resize', checkTouch);

    const handleMouseMove = (e: MouseEvent) => {
      if (!isTouch) {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
        if (!isVisible) setIsVisible(true);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('resize', checkTouch);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [isTouch, isVisible, mouseX, mouseY]);

  if (isTouch || !isVisible || cursorVariant === 'hidden') {
    return null;
  }

  const getVariantStyles = () => {
    switch (cursorVariant) {
      case 'rfq':
        return {
          width: 80,
          height: 80,
          backgroundColor: '#0369a1', // Solid crisp navy sky
          border: '2px solid #0284c7',
          color: '#ffffff',
          scale: 1,
          opacity: 0.95
        };
      case 'view':
        return {
          width: 72,
          height: 72,
          backgroundColor: '#0f172a',
          border: '2px solid #38bdf8',
          color: '#ffffff',
          scale: 1,
          opacity: 0.95
        };
      case 'image':
        return {
          width: 56,
          height: 56,
          backgroundColor: 'rgba(3, 105, 161, 0.15)',
          border: '1.5px solid #0369a1',
          scale: 1.1,
          opacity: 0.8
        };
      case 'button':
        return {
          width: 36,
          height: 36,
          backgroundColor: 'rgba(3, 105, 161, 0.15)',
          border: '1.5px solid #0284c7',
          scale: 1.2,
          opacity: 0.85
        };
      default:
        return {
          width: 10,
          height: 10,
          backgroundColor: '#0369a1',
          border: '1px solid #0284c7',
          scale: 1,
          opacity: 0.8
        };
    }
  };

  const currentStyles = getVariantStyles();

  return (
    <motion.div
      id="custom-cursor-element"
      className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full flex items-center justify-center font-mono text-[10px] font-bold tracking-wider uppercase backdrop-blur-xs select-none shadow-lg"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%'
      }}
      animate={currentStyles}
      transition={{ type: 'spring', damping: 25, stiffness: 350 }}
    >
      {(cursorVariant === 'view' || cursorVariant === 'rfq') && (
        <span className="text-center font-bold px-1">{cursorText || (cursorVariant === 'rfq' ? 'GET RFQ' : 'VIEW')}</span>
      )}
    </motion.div>
  );
};
