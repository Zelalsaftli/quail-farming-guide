import React from 'react';
import { GitBranch, Scale, Egg as EggIcon, Baby, Clock } from 'lucide-react';

export const ProductionCycle: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 mb-10">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-primary-100 text-primary-600 rounded-xl">
          <GitBranch size={24} />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">هيكل الدورة الإنتاجية</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
        {/* Connector Line (Desktop) */}
        <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gray-100 -z-0"></div>

        {/* Stage 1 */}
        <div className="relative z-10 bg-white p-4 rounded-xl border border-earth-100 shadow-sm hover:border-earth-300 transition-all text-center">
          <div className="w-12 h-12 mx-auto bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mb-3 font-bold border-4 border-white">
            <Clock size={20} />
          </div>
          <h3 className="font-bold text-gray-900">التفريخ والفقس</h3>
          <span className="text-xs font-semibold text-yellow-600 bg-yellow-50 px-2 py-1 rounded-full mt-2 inline-block">17 - 18 يوم</span>
          <p className="text-xs text-gray-500 mt-2">حرارة 37.5°م ورطوبة منضبطة</p>
        </div>

        {/* Stage 2 */}
        <div className="relative z-10 bg-white p-4 rounded-xl border border-earth-100 shadow-sm hover:border-earth-300 transition-all text-center">
          <div className="w-12 h-12 mx-auto bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-3 font-bold border-4 border-white">
            <Baby size={20} />
          </div>
          <h3 className="font-bold text-gray-900">الحضانة والنمو</h3>
          <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-1 rounded-full mt-2 inline-block">1 - 35 يوم</span>
          <p className="text-xs text-gray-500 mt-2">رعاية مكثفة وتغذية بادئة</p>
        </div>

        {/* Stage 3 (Decision Point) */}
        <div className="relative z-10 bg-white p-4 rounded-xl border border-primary-100 shadow-sm ring-2 ring-primary-50 transition-all text-center col-span-1 md:col-span-2">
          <div className="w-12 h-12 mx-auto bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mb-3 font-bold border-4 border-white">
            <GitBranch size={20} />
          </div>
          <h3 className="font-bold text-gray-900 mb-4">نقطة اتخاذ القرار (عمر 35-42 يوم)</h3>
          
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-gray-50 p-2 rounded-lg">
              <div className="flex justify-center text-red-500 mb-1"><Scale size={16} /></div>
              <p className="text-xs font-bold text-gray-700">خط التسمين</p>
              <p className="text-[10px] text-gray-400">الذبح (وزن 200-250جم)</p>
            </div>
            <div className="bg-gray-50 p-2 rounded-lg">
              <div className="flex justify-center text-yellow-500 mb-1"><EggIcon size={16} /></div>
              <p className="text-xs font-bold text-gray-700">بيض مائدة</p>
              <p className="text-[10px] text-gray-400">إناث فقط للبيض التجاري</p>
            </div>
            <div className="bg-gray-50 p-2 rounded-lg">
              <div className="flex justify-center text-purple-500 mb-1"><Baby size={16} /></div>
              <p className="text-xs font-bold text-gray-700">بيض مخصب</p>
              <p className="text-[10px] text-gray-400">أمّات (ذكور + إناث)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};