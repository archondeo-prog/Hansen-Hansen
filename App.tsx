
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LessonLibrary from './components/LessonLibrary';
import MathSolver from './components/MathSolver';
import QuizView from './components/QuizView';
import FormulaLibrary from './components/FormulaLibrary';
import { View } from './types';
import { Language } from './translations';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [language, setLanguage] = useState<Language>('id');

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard language={language} />;
      case View.LESSONS:
        return <LessonLibrary language={language} />;
      case View.FORMULAS:
        return <FormulaLibrary language={language} />;
      case View.SOLVER:
        return <MathSolver language={language} />;
      case View.QUIZ:
        return <QuizView language={language} />;
      case View.PROFILE:
        return (
          <div className="p-8 text-center bg-white rounded-3xl border border-slate-100">
             <div className="w-24 h-24 bg-indigo-100 rounded-full mx-auto flex items-center justify-center text-4xl mb-4">👑</div>
             <h2 className="text-2xl font-bold text-slate-800">{language === 'id' ? 'Profil Pelajar' : 'Student Profile'}</h2>
             <p className="text-slate-500">{language === 'id' ? 'Halaman profil masih dalam tahap pengembangan.' : 'Profile page is under development.'}</p>
          </div>
        );
      default:
        return <Dashboard language={language} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        language={language} 
        onLanguageChange={setLanguage}
      />
      
      <main className="ml-64 p-8 min-h-screen">
        <div className="max-w-6xl mx-auto pb-20 md:pb-8">
          {renderView()}
        </div>
      </main>

      {/* Quick Access Mobile Nav (Hidden on Desktop) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50">
        <button onClick={() => setCurrentView(View.DASHBOARD)} className={`text-xl ${currentView === View.DASHBOARD ? 'text-indigo-600' : 'text-slate-400'}`}>🏠</button>
        <button onClick={() => setCurrentView(View.LESSONS)} className={`text-xl ${currentView === View.LESSONS ? 'text-indigo-600' : 'text-slate-400'}`}>📚</button>
        <button onClick={() => setCurrentView(View.FORMULAS)} className={`text-xl ${currentView === View.FORMULAS ? 'text-indigo-600' : 'text-slate-400'}`}>⚡</button>
        <button onClick={() => setCurrentView(View.SOLVER)} className={`text-xl ${currentView === View.SOLVER ? 'text-indigo-600' : 'text-slate-400'}`}>🤖</button>
        <button onClick={() => setCurrentView(View.QUIZ)} className={`text-xl ${currentView === View.QUIZ ? 'text-indigo-600' : 'text-slate-400'}`}>📝</button>
      </div>
    </div>
  );
};

export default App;
