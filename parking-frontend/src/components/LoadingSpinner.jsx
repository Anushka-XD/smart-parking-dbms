import React from 'react';

export default function LoadingSpinner({ size = 'md', message = 'Loading...' }) {
  const sizeClass = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  }[size];

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12">
      <div className={`${sizeClass} relative`}>
        <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full animate-spin" />
        <div className="absolute inset-1 bg-neon-dark rounded-full" />
      </div>
      <p className="text-neon-cyan font-tech text-sm">{message}</p>
    </div>
  );
}
