
import React from 'react';
import { View } from '../types';
import { translations, Language } from '../translations';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, language, onLanguageChange }) => {
  const t = translations[language].sidebar;
  
  const menuItems = [
    { id: View.DASHBOARD, label: t.dashboard, icon: '🏠' },
    { id: View.LESSONS, label: t.lessons, icon: '📚' },
    { id: View.FORMULAS, label: t.formulas, icon: '⚡' },
    { id: View.SOLVER, label: t.solver, icon: '🤖' },
    { id: View.QUIZ, label: t.quiz, icon: '📝' },
    { id: View.PROFILE, label: t.profile, icon: '👤' },
  ];

  return (
    <div className="w-64 h-full bg-indigo-900 text-white flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <span className="text-3xl">📐</span> Mathema
        </h1>
        <p className="text-indigo-300 text-xs mt-1">AI Math Tutor</p>
      </div>
      
      <nav className="flex-1 px-4 py-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all duration-200 ${
              currentView === item.id 
                ? 'bg-indigo-700 text-white shadow-lg shadow-indigo-950/20' 
                : 'text-indigo-200 hover:bg-indigo-800'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-indigo-800 space-y-4">
        {/* Language Switcher */}
        <div>
          <p className="text-[10px] text-indigo-400 uppercase tracking-widest font-bold mb-2 ml-2">{t.language}</p>
          <div className="flex bg-indigo-950 p-1 rounded-xl">
            <button 
              onClick={() => onLanguageChange('id')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${language === 'id' ? 'bg-indigo-600 text-white' : 'text-indigo-400 hover:text-white'}`}
            >
              🇮🇩 ID
            </button>
            <button 
              onClick={() => onLanguageChange('en')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${language === 'en' ? 'bg-indigo-600 text-white' : 'text-indigo-400 hover:text-white'}`}
            >
              🇺🇸 EN
            </button>
          </div>
        </div>

        <div className="bg-indigo-800/50 p-4 rounded-xl">
          <p className="text-xs text-indigo-300 mb-1">{t.subscription}</p>
          <p className="font-semibold text-sm">{t.premium}</p>
          <div className="w-full bg-indigo-900 h-1 mt-2 rounded-full">
            <div className="bg-green-400 w-3/4 h-full rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
