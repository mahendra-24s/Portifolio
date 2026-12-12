import React from 'react';
import { useMagnetic } from '../../hooks/useMagnetic';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
  className?: string;
  asChild?: boolean;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  strength = 0.35,
  className = '',
  ...props
}) => {
  const magneticRef = useMagnetic<HTMLButtonElement>({ strength });

  return (
    <button
      ref={magneticRef}
      className={`relative inline-flex items-center justify-center transition-colors duration-200 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
