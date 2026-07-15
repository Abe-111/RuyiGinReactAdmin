import React from 'react';
import { motion } from 'framer-motion';

interface GlowingButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export default function GlowingButton({ children, onClick, className = '' }: GlowingButtonProps) {
  return (
    <motion.button
      className={`glowing-button ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={{
        padding: '8px 20px',
        borderRadius: '8px',
        border: '1px solid rgba(0, 212, 255, 0.4)',
        background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.15), rgba(37, 99, 235, 0.15))',
        color: 'white',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 500,
        backdropFilter: 'blur(10px)',
        boxShadow: '0 0 20px rgba(0, 212, 255, 0.2), inset 0 0 20px rgba(0, 212, 255, 0.05)',
        transition: 'all 0.3s ease',
      }}
    >
      {children}
    </motion.button>
  );
}
