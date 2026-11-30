import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const LOGO_SRC =
  '/assets/aistudio/Gemini_Generated_Image_birb6vbirb6vbirb_a7fddcd8.png';

export function BrandLogo({
  variant = 'dark',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const sizeClasses = {
    sm: 'h-10',
    md: 'h-12 sm:h-14',
    lg: 'h-16 sm:h-20',
  }[size];

  const toneClasses =
    variant === 'light' ? 'brightness-0 invert opacity-95' : '';

  return (
    <span className={`inline-flex items-center justify-center select-none ${className}`}>
      <img
        src={LOGO_SRC}
        alt="Tosty Café & Bakery"
        referrerPolicy="no-referrer"
        className={`w-auto object-contain ${sizeClasses} ${toneClasses}`}
      />
    </span>
  );
}
