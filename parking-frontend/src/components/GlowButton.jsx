import React from 'react';

export default function GlowButton({
  children,
  onClick,
  className = '',
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
}) {
  const baseClass = 'font-tech font-semibold transition-all duration-300 relative overflow-hidden disabled:opacity-50';

  const sizeClass = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg',
  }[size];

  const variantClass = {
    primary: 'bg-neon-cyan text-neon-dark hover:shadow-neon hover:scale-105',
    secondary: 'bg-neon-purple text-white hover:shadow-neon-purple hover:scale-105',
    danger: 'bg-neon-pink text-white hover:shadow-neon-pink hover:scale-105',
    outline: 'border-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10 hover:shadow-neon',
  }[variant];

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClass} ${sizeClass} ${variantClass} ${widthClass} rounded ${className}`}
    >
      {loading ? (
        <span className="flex items-center gap-2 justify-center">
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          Loading...
        </span>
      ) : (
        children
      )}
    </button>
  );
}
