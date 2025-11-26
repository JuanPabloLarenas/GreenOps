import React from 'react';

interface EmissionCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  colorClass?: string;
}

export const EmissionCard: React.FC<EmissionCardProps> = ({ title, value, unit, subtitle, icon, colorClass = "bg-slate-800" }) => {
  return (
    <div className={`${colorClass} rounded-xl p-6 border border-slate-700 shadow-lg`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">{title}</p>
          <div className="mt-2 flex items-baseline">
            <span className="text-3xl font-bold text-white">{value}</span>
            {unit && <span className="ml-1 text-slate-400 font-medium">{unit}</span>}
          </div>
          {subtitle && <p className="mt-2 text-xs text-emerald-400">{subtitle}</p>}
        </div>
        {icon && <div className="p-2 bg-slate-700/50 rounded-lg">{icon}</div>}
      </div>
    </div>
  );
};