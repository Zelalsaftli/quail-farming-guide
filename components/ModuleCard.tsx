import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { TrainingUnit } from '../types';

interface ModuleCardProps {
  unit: TrainingUnit;
  onClick: () => void;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ unit, onClick }) => {
  const Icon = unit.icon;

  return (
    <div 
      onClick={onClick}
      className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-primary-200 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full"
    >
      <div>
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${unit.color} transition-transform group-hover:scale-110 duration-300`}>
          <Icon size={28} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{unit.title}</h3>
        <p className="text-gray-500 leading-relaxed text-sm mb-4">
          {unit.shortDescription}
        </p>
      </div>
      
      <div className="flex items-center text-primary-600 font-medium text-sm group-hover:gap-2 transition-all">
        <span>بدء الوحدة</span>
        <ChevronLeft size={16} className="mt-0.5" />
      </div>
    </div>
  );
};