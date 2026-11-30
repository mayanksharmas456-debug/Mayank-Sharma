import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'caramel' | 'outline' | 'cream';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      'bg-[#70452F] text-[#FAF7F1] hover:bg-[#5A3624] shadow-sm hover:shadow-md active:scale-[0.99]',
    secondary:
      'bg-[#F5EBDD] text-[#29221E] hover:bg-[#EAD9C3] border border-[#70452F]/15',
    caramel:
      'bg-[#A66B43] text-[#FAF7F1] hover:bg-[#8E5936] shadow-sm hover:shadow-md',
    outline:
      'bg-transparent text-[#70452F] border border-[#70452F]/35 hover:bg-[#F5EBDD]/70 hover:border-[#70452F]',
    cream:
      'bg-[#FAF7F1] text-[#29221E] hover:bg-[#F5EBDD] shadow-sm hover:shadow-md',
  };

  const sizeStyles: Record<ButtonSize, string> = {
    sm: 'px-4 py-2 text-xs min-h-[38px]',
    md: 'px-6 py-2.5 text-sm min-h-[42px]',
    lg: 'px-7 py-3.5 text-sm sm:text-base min-h-[48px]',
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-150 ease-out cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${sizeStyles[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
