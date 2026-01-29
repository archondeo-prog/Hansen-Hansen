
import React, { useState, useRef } from 'react';
import { MOCK_FORMULAS } from '../constants';
import { Language, translations } from '../translations';
import { Formula, Difficulty, GradeLevel } from '../types';
import { AudioTeacher } from '../services/voiceService';
import AudioVisualizer from './AudioVisualizer';

interface FormulaLibraryProps {
  language: Language;
}

const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  'Mudah': 'bg-green-100 text-green-700 border-green-200',
  'Sedang': 'bg-blue-100 text-blue-700 border-blue-200',
  'Sulit': 'bg-orange-100 text-orange-700 border-orange-200',
  'Kompetisi': 'bg-red-100 text-red-700 border-red-200',
  'Olimpiade': 'bg-purple-100 text-purple-700 border-purple-200'
};

const VisualDiagram: React.FC<{ type?: string }> = ({ type }) => {
  if (!type) return null;
  
  return (
    <div className="w-full h-48 bg-slate-900 rounded-[32px] mb-6 border-4 border-slate-800 flex items-center justify-center relative overflow-hidden shadow-inner">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:20px_20px]"></div>
      
      {/* Dynamic Visual Symbols */}
      {type === 'circle' && (
        <div className="w-28 h-28 rounded-full border-4 border-indigo-500/50 flex items-center justify-center bg-indigo-500/10 animate-pulse">
           <div className="w-1 h-14 bg-indigo-400 origin-bottom transform -rotate-45"></div>
           <div className="absolute inset-0 border-2 border-indigo-400/20 rounded-full scale-110"></div>
        </div>
      )}
      {type === 'square' && (
        <div className="w-24 h-24 border-4 border-indigo-500/50 bg-indigo-500/10 flex items-center justify-center relative">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-indigo-400 font-bold uppercase">Side (s)</div>
          <div className="w-16 h-16 border-2 border-indigo-400/20"></div>
        </div>
      )}
      {type === 'triangle' && (
        <div className="w-0 h-0 border-l-[50px] border-l-transparent border-r-[50px] border-r-transparent border-b-[90px] border-b-indigo-500/40 relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-4 w-0.5 h-16 bg-indigo-300/30 dashed"></div>
        </div>
      )}
      {type === 'vector' && (
        <div className="w-40 h-1 bg-indigo-500/50 relative transform -rotate-12">
          <div className="absolute -right-2 -top-1.5 border-l-[12px] border-l-indigo-500 border-y-[6px] border-y-transparent"></div>
          <div className="absolute -left-1 -top-1 w-2 h-2 bg-indigo-400 rounded-full"></div>
        </div>
      )}
      {type === 'graph' && (
        <div className="w-48 h-28 border-b-2 border-l-2 border-slate-700 relative">
          <svg className="absolute bottom-0 left-0 w-full h-full text-indigo-500/60" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,80 Q50,0 100,80" fill="none" stroke="currentColor" strokeWidth="3" />
          </svg>
          <div className="absolute bottom-2 left-2 w-1 h-1 bg-red-400 rounded-full"></div>
        </div>
      )}
      
      <div className="absolute bottom-4 right-6 text-[9px] font-black text-slate-500 uppercase tracking-[0.3em]">Abstract Model</div>
    </div>
  );
};

const FormulaLibrary: React.FC<FormulaLibraryProps> = ({ language }) => {
  const t = translations[language].formulas;
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState<'All' | GradeLevel>('All');
  const [selectedFormula, setSelectedFormula] = useState<Formula | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const teacherRef = useRef(new AudioTeacher());

  const handleSpeak = async (formula: Formula) => {
    if (isSpeaking) {
      teacherRef.current.stop();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      const textToSpeak = `Ini adalah ${formula.title} dalam kategori ${formula.category}. Rumusnya adalah ${formula.standardFormula}. ${formula.description}. Contoh aplikasinya: ${formula.example}. ${formula.fastMethod ? 'Tips khusus untukmu: ' + formula.fastMethod : ''}`;
      await teacherRef.current.speak(textToSpeak);
    }
  };

  const closeModal = () => {
    setSelectedFormula(null);
    teacherRef.current.stop();
    setIsSpeaking(false);
  };

  const filteredFormulas = MOCK_FORMULAS.filter(f => {
    const matchesSearch = f.title.toLowerCase().includes(search.toLowerCase()) || 
                          f.category.toLowerCase().includes(search.toLowerCase()) ||
                          f.standardFormula.toLowerCase().includes(search.toLowerCase());
    const matchesGrade = gradeFilter === 'All' || f.grade === gradeFilter;
    return matchesSearch && matchesGrade;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">Eksiklopedia Rumus</h1>
          <p className="text-slate-500 mt-1">Gudang formula cerdas dengan penjelasan visual & suara.</p>
        </div>
        <div className="relative group">
          <input
            type="text"
            placeholder={t.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-96 px-6 py-3 pl-14 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm"
          />
          <span className="absolute left-5 top-3.5 text-slate-400 text-xl group-focus-within:text-indigo-500 transition-colors">🔍</span>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
        {['All', 'SD', 'SMP', 'SMA', 'S1', 'S2', 'S3'].map((g) => (
          <button
            key={g}
            onClick={() => setGradeFilter(g as any)}
            className={`px-6 py-2.5 rounded-2xl text-sm font-bold border transition-all whitespace-nowrap ${
              gradeFilter === g ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-200' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
            }`}
          >
            {g === 'All' ? 'Semua Jenjang' : g}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFormulas.map((formula) => (
          <div 
            key={formula.id} 
            onClick={() => setSelectedFormula(formula)}
            className="group bg-white p-7 rounded-[32px] border border-slate-100 hover:border-indigo-500 hover:shadow-2xl transition-all cursor-pointer flex flex-col relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:scale-125 transition-transform">
              <span className="text-8xl">📐</span>
            </div>
            
            <div className="flex justify-between items-start mb-6">
              <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em]">{formula.category}</p>
              <span className={`text-[9px] font-black px-2.5 py-1 rounded-lg border uppercase tracking-tighter ${DIFFICULTY_COLORS[formula.difficulty]}`}>
                {formula.difficulty}
              </span>
            </div>
            
            <h3 className="text-2xl font-black text-slate-800 mb-6 group-hover:text-indigo-600 transition-colors leading-tight">
              {formula.title}
            </h3>
            
            <div className="bg-slate-50 p-5 rounded-2xl mb-6 font-mono text-sm border border-slate-100 text-indigo-700 text-center shadow-inner overflow-hidden whitespace-nowrap overflow-ellipsis">
              {formula.standardFormula}
            </div>
            
            <div className="mt-auto flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{formula.grade}</span>
              <button className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                ➜
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedFormula && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xl z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-[48px] shadow-2xl overflow-hidden animate-in zoom-in duration-500 border-[12px] border-white">
            <div className="p-10 space-y-8 max-h-[90vh] overflow-y-auto scrollbar-hide">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-600 text-[10px] font-black rounded-lg uppercase tracking-widest">{selectedFormula.category}</span>
                    <span className="text-slate-400 text-[10px] font-bold">GRADE {selectedFormula.grade}</span>
                  </div>
                  <h2 className="text-4xl font-black text-slate-800 tracking-tighter leading-none">{selectedFormula.title}</h2>
                </div>
                <div className="flex items-center gap-3">
                   <AudioVisualizer active={isSpeaking} />
                   <button 
                     onClick={() => handleSpeak(selectedFormula)}
                     className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-90 ${isSpeaking ? 'bg-red-500 text-white shadow-red-200' : 'bg-indigo-600 text-white shadow-indigo-200 hover:bg-indigo-700'}`}
                   >
                     {isSpeaking ? <span className="text-xl">⏹️</span> : <span className="text-xl">🔊</span>}
                   </button>
                   <button onClick={closeModal} className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors shadow-sm">✕</button>
                </div>
              </div>

              <VisualDiagram type={selectedFormula.visualDiagram} />

              <div className="space-y-8">
                <div className="bg-slate-900 text-white p-10 rounded-[40px] font-mono text-3xl text-center shadow-2xl border-4 border-slate-800 relative group">
                   <div className="absolute top-0 left-10 -translate-y-1/2 bg-indigo-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg">Notasi Standar</div>
                   <div className="break-all">{selectedFormula.standardFormula}</div>
                </div>

                {selectedFormula.fastMethod && (
                  <div className="bg-amber-50 border-4 border-amber-100 p-8 rounded-[32px] relative">
                    <div className="absolute top-0 right-10 -translate-y-1/2 bg-amber-500 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg flex items-center gap-2">
                      ⚡ Quick Method
                    </div>
                    <p className="text-xl font-bold text-amber-900 leading-relaxed italic">"{selectedFormula.fastMethod}"</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-indigo-50/50 p-8 rounded-[32px] border-2 border-indigo-100">
                    <h4 className="text-[11px] font-black text-indigo-700 mb-3 uppercase tracking-widest">Contoh Aplikasi</h4>
                    <p className="text-slate-700 font-medium leading-relaxed">{selectedFormula.example}</p>
                  </div>
                  <div className="bg-slate-50 p-8 rounded-[32px] border-2 border-slate-100">
                    <h4 className="text-[11px] font-black text-slate-400 mb-3 uppercase tracking-widest">Deskripsi Konsep</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{selectedFormula.description}</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={closeModal}
                className="w-full py-6 bg-slate-900 text-white rounded-[28px] font-black text-lg hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200 mt-4 active:scale-95"
              >
                Paham, Tutup Panel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FormulaLibrary;
