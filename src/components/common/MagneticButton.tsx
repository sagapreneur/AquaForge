import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  id?: string;
  type?: 'button' | 'submit' | 'reset';
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  disabled?: boolean;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  onClick,
  variant = 'primary',
  size = 'md',
  id,
  type = 'button',
  onMouseEnter,
  onMouseLeave,
  disabled = false
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || window.innerWidth < 1024) return;
    const { clientX, clientY } = e;
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      const middleX = clientX - (rect.left + rect.width / 2);
      const middleY = clientY - (rect.top + rect.height / 2);
      setPosition({ x: middleX * 0.15, y: middleY * 0.15 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
    if (onMouseLeave) onMouseLeave();
  };

  const sizeClasses = {
    sm: 'px-3.5 py-1.5 text-xs tracking-wide',
    md: 'px-5 py-2.5 text-sm font-medium tracking-wide',
    lg: 'px-7 py-3.5 text-base font-semibold tracking-wide'
  }[size];

  const variantClasses = {
    primary: 'bg-sky-700 hover:bg-sky-800 text-white shadow-sm border border-sky-800 font-semibold',
    secondary: 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm border border-slate-900 font-semibold',
    outline: 'bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 shadow-xs font-semibold',
    accent: 'bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-sm',
    ghost: 'bg-transparent hover:bg-slate-100 text-slate-700 hover:text-slate-900 font-medium'
  }[variant];

  return (
    <motion.button
      ref={buttonRef}
      id={id}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 350, damping: 25, mass: 0.2 }}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`relative inline-flex items-center justify-center gap-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses} ${variantClasses} ${className}`}
    >
      {children}
    </motion.button>
  );
};
