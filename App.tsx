import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ModuleCard } from './components/ModuleCard';
import { ModuleDetail } from './components/ModuleDetail';
import { Assistant } from './components/Assistant';
import { TRAINING_UNITS } from './constants';
import { TrainingUnit } from './types';
import { Menu, BookOpen, ChevronLeft, ChevronDown, ChevronUp } from 'lucide-react';
import { ProductionCycle } from './components/ProductionCycle';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLearningPathExpanded, setIsLearningPathExpanded] = useState(false);

  const selectedUnit = TRAINING_UNITS.find(u => u.id === selectedUnitId);

  const handleUnitClick = (unitId: string) => {
    setSelectedUnitId(unitId);
    setActiveTab('modules');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToModules = () => {
    setSelectedUnitId(null);
  };

  const renderContent = () => {
    if (activeTab === 'assistant') {
      return <Assistant />;
    }

    if (activeTab === 'modules' && selectedUnit) {
      return <ModuleDetail unit={selectedUnit} onBack={handleBackToModules} />;
    }

    if (activeTab === 'modules') {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">الوحدات التدريبية</h1>
              <p className="text-gray-500 mt-2">اختر وحدة للبدء في التعلم</p>
            </div>
            <div className="bg-primary-100 p-3 rounded-full text-primary-600 hidden md:block">
              <BookOpen size={24} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {TRAINING_UNITS.map((unit) => (
              <ModuleCard 
                key={unit.id} 
                unit={unit} 
                onClick={() => handleUnitClick(unit.id)} 
              />
            ))}
          </div>
        </div>
      );
    }

    // Dashboard (Home)
    const unitsToShow = isLearningPathExpanded ? TRAINING_UNITS : TRAINING_UNITS.slice(0, 4);

    return (
      <div className="space-y-10 animate-fade-in">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-earth-800 to-earth-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-lg">
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
              تعلم أسس تربية <br/>
              <span className="text-earth-200">السمان باحترافية</span>
            </h1>
            <p className="text-earth-100 text-lg mb-8 leading-relaxed">
              دليلك الشامل بدءاً من رعاية البيض وحتى التسويق، مدعم بأحدث الأساليب العلمية.
            </p>
            <button 
              onClick={() => setActiveTab('modules')}
              className="bg-white text-earth-800 px-6 py-3 rounded-xl font-bold hover:bg-earth-50 transition-colors flex items-center gap-2"
            >
              ابدأ التعلم الآن
              <ChevronLeft size={20} className="mt-0.5" />
            </button>
          </div>
        </div>

        {/* Production Cycle Overview */}
        <ProductionCycle />

        {/* Quick Access Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">مسار التعلم</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {unitsToShow.map((unit) => {
              const Icon = unit.icon;
              return (
                <div 
                  key={unit.id}
                  onClick={() => handleUnitClick(unit.id)}
                  className="bg-white p-5 rounded-2xl border border-gray-100 hover:shadow-md hover:border-primary-200 cursor-pointer transition-all flex items-center gap-4"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${unit.color}`}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm">{unit.title.split(':')[1] || unit.title}</h3>
                    <p className="text-xs text-gray-400 mt-1">اضغط للتفاصيل</p>
                  </div>
                </div>
              );
            })}
          </div>
          {TRAINING_UNITS.length > 4 && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setIsLearningPathExpanded(!isLearningPathExpanded)}
                className="bg-white border border-gray-200 text-gray-700 font-semibold px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-2 mx-auto shadow-sm"
              >
                {isLearningPathExpanded ? (
                  <>
                    <span>عرض أقل</span>
                    <ChevronUp size={18} />
                  </>
                ) : (
                  <>
                    <span>عرض كل المسارات</span>
                    <ChevronDown size={18} />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
        
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'modules') setSelectedUnitId(null);
        }}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <main className="flex-1 transition-all duration-300 w-full">
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-gray-200 p-4 sticky top-0 z-30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold">
              س
            </div>
            <span className="font-bold text-gray-800">دليل السمان</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <Menu size={24} />
          </button>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
