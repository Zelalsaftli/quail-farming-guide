import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { TrainingUnit } from '../types';

interface ModuleDetailProps {
  unit: TrainingUnit;
  onBack: () => void;
}

export const ModuleDetail: React.FC<ModuleDetailProps> = ({ unit, onBack }) => {
  const Icon = unit.icon;

  return (
    <div className="animate-fade-in pb-10">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 hover:text-primary-600 transition-colors mb-6 group font-medium"
      >
        <ArrowRight size={20} className="group-hover:-translate-x-1 transition-transform" />
        <span>عودة للقائمة</span>
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-8">
        <div className={`p-8 md:p-12 ${unit.color} bg-opacity-20`}>
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className={`p-4 rounded-2xl bg-white shadow-lg ${unit.color.replace('bg-', 'text-').replace('text-', 'text-opacity-')}`}>
              <Icon size={40} />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{unit.title}</h1>
              <p className="text-gray-700 opacity-90 text-lg">{unit.shortDescription}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {unit.sections.map((section, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-sm font-bold">
                {idx + 1}
              </span>
              {section.title}
            </h2>
            <div className="prose prose-lg text-gray-600 max-w-none leading-relaxed">
              <p className="mb-6">{section.content}</p>
              
              {section.points && (
                <div className="bg-gray-50 rounded-xl p-5 md:p-6">
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">نقاط هامة</h4>
                  <ul className="grid gap-3">
                    {section.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-3">
                        <CheckCircle2 size={20} className="text-primary-500 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-primary-600 rounded-2xl p-8 text-center text-white">
        <BookOpen size={48} className="mx-auto mb-4 opacity-80" />
        <h3 className="text-2xl font-bold mb-2">أتممت هذه الوحدة!</h3>
        <p className="opacity-90 mb-6">يمكنك الآن الانتقال للوحدة التالية أو طرح أسئلة على المساعد الذكي.</p>
        <button 
          onClick={onBack}
          className="bg-white text-primary-700 px-8 py-3 rounded-xl font-bold hover:bg-primary-50 transition-colors shadow-lg"
        >
          إكمال والمتابعة
        </button>
      </div>
    </div>
  );
};