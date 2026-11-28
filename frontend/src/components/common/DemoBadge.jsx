import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const DemoBadge = ({ text = "DEMO SAMPLE DATA" }) => {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300 shadow-xs">
      <AlertTriangle className="w-3 h-3 text-amber-700" />
      <span>{text}</span>
    </span>
  );
};
