import React from 'react';

export default function DashboardCard({ title, value, icon, unit = '', color = 'cyan' }) {
  const colorClass = {
    cyan: 'from-neon-cyan/20 to-neon-cyan/5 border-neon-cyan/30 shadow-neon',
    pink: 'from-neon-pink/20 to-neon-pink/5 border-neon-pink/30 shadow-neon-pink',
    purple: 'from-neon-purple/20 to-neon-purple/5 border-neon-purple/30 shadow-neon-purple',
  }[color];

  const textColor = {
    cyan: 'text-neon-cyan',
    pink: 'text-neon-pink',
    purple: 'text-neon-purple',
  }[color];

  return (
    <div
      className={`bg-gradient-to-br ${colorClass} border rounded-lg p-6 backdrop-blur-md hover:scale-105 transition-transform duration-300`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-neon-cyan/70 text-sm font-tech mb-2">{title}</p>
          <div className="flex items-end gap-2">
            <span className={`${textColor} text-4xl font-bold`}>{value}</span>
            {unit && <span className="text-neon-cyan/70 text-sm mb-1">{unit}</span>}
          </div>
        </div>
        <div className={`${textColor} text-4xl opacity-20`}>{icon}</div>
      </div>
    </div>
  );
}
