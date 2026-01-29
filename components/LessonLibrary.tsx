
import React, { useState, useRef } from 'react';
import { MOCK_LESSONS } from '../constants';
import { Lesson, Difficulty, GradeLevel, LearningMode } from '../types';
import { AudioTeacher } from '../services/voiceService';
import AudioVisualizer from './AudioVisualizer';
import { translations, Language } from '../translations';

const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  'Mudah': 'bg-green-100 text-green-700 border-green-200',
  'Sedang': 'bg-blue-100 text-blue-700 border-blue-200',
  'Sulit': 'bg-orange-100 text-orange-700 border-orange-200',
  'Kompetisi': 'bg-red-100 text-red-700 border-red-200',
  'Olimpiade': 'bg-purple-100 text-purple-700 border-purple-200'
};

const VisualComponent: React.FC<{ subtext?: string, content: string }> = ({ subtext, content }) => (
  <div className="my-6 bg-slate-900 rounded-2xl p-8 border-4 border-slate-800 shadow-inner relative overflow-hidden group">
    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
      <div className="w-32 h-32 border-8 border-white rounded-full"></div>
    </div>
    <div className="relative z-10 flex flex-col items-center text-center">
      <div className="w-20 h-20 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-4 border border-indigo-400/30">
        <span className="text-4xl">💡</span>
      </div>
      <p className="text-indigo-100 font-medium text-lg leading-relaxed mb-4">{content}</p>
      {subtext && <p className="text-slate-400 text-sm italic">"{subtext}"</p>}
    </div>
  </div>
);

interface LessonLibraryProps {
  language: Language;
}

const LessonLibrary: React.FC<LessonLibraryProps> = ({ language }) => {
  const t = translations[language];
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<'Semua' | GradeLevel>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMode, setActiveMode] = useState<LearningMode>('Biasa');
  const [isSpeaking, setIsSpeaking] = useState<string | null>(null);
  const teacherRef = useRef(new AudioTeacher());

  const handleSpeak = async (text: string, sectionId: string) => {
    if (isSpeaking === sectionId) {
      teacherRef.current.stop();
      setIsSpeaking(null);
    } else {
      setIsSpeaking(sectionId);
      const modeContext = activeMode === 'Pro' ? 'Gunakan bahasa akademis dan dalam.' : activeMode === 'Flash' ? 'Berikan poin-poin intinya saja dengan cepat.' : 'Gunakan bahasa yang mudah dimengerti.';
      await teacherRef.current.speak(`${modeContext} ${text}`);
    }
  };

  const filteredLessons = MOCK_LESSONS.filter(lesson => {
    const matchesGrade = selectedGrade === 'Semua' || lesson.grade === selectedGrade;
    const matchesSearch = lesson.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch && matchesGrade;
  });

  if (selectedLesson) {
    // Filter sections based on active mode
    const filteredSections = selectedLesson.sections.filter(s => !s.mode || s.mode === activeMode);

    return (
      <div className="animate-in slide-in-from-right duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <button 
            onClick={() => { setSelectedLesson(null); teacherRef.current.stop(); setIsSpeaking(null); }}
            className="flex items-center gap-2 text-indigo-600 font-bold hover:translate-x-1 transition-transform"
          >
            ← Kembali ke Daftar Materi
          </button>
          
          <div className="flex bg-slate-100 p-1 rounded-2xl shadow-inner">
            {(['Biasa', 'Pro', 'Flash'] as LearningMode[]).map(m => (
              <button
                key={m}
                onClick={() => { setActiveMode(m); teacherRef.current.stop(); setIsSpeaking(null); }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeMode === m ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
                }`}
              >
                {t.modes[m.toLowerCase() as keyof typeof t.modes]}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="bg-indigo-600 p-8 text-white relative">
            <div className="absolute top-0 right-0 p-8 opacity-10 text-9xl">{selectedLesson.icon}</div>
            <div className="relative z-10">
              <span className="px-3 py-1 bg-white/20 rounded-lg text-xs font-bold backdrop-blur-sm mb-4 inline-block">
                {selectedLesson.category} · {selectedLesson.grade}
              </span>
              <h1 className="text-4xl font-black mb-2">{selectedLesson.title}</h1>
              <p className="text-indigo-100 max-w-2xl">{selectedLesson.description}</p>
            </div>
          </div>

          <div className="p-8 lg:p-12 space-y-12 max-w-4xl mx-auto">
            {filteredSections.length > 0 ? filteredSections.map((section, idx) => {
              const sectionId = `${selectedLesson.id}-${idx}`;
              const textToSpeak = Array.isArray(section.content) ? section.content.join('. ') : section.content;

              return (
                <div key={idx} className="animate-in fade-in slide-in-from-bottom duration-700">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                      <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center text-sm">{idx + 1}</span>
                      {section.title}
                    </h2>
                    <div className="flex items-center gap-3">
                      <AudioVisualizer active={isSpeaking === sectionId} />
                      <button 
                        onClick={() => handleSpeak(textToSpeak, sectionId)}
                        className={`p-2 rounded-full transition-all ${isSpeaking === sectionId ? 'bg-red-100 text-red-600' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'}`}
                      >
                        {isSpeaking === sectionId ? '⏹️' : '🔊'}
                      </button>
                    </div>
                  </div>

                  {section.type === 'text' && (
                    <p className="text-slate-600 leading-relaxed text-lg">{section.content as string}</p>
                  )}

                  {section.type === 'visual' && (
                    <VisualComponent content={section.content as string} subtext={section.subtext} />
                  )}

                  {section.type === 'formula-box' && (
                    <div className="bg-indigo-50 border-2 border-indigo-200 p-8 rounded-3xl text-center shadow-lg shadow-indigo-100/50">
                      <code className="text-2xl font-mono font-black text-indigo-900 break-all">{section.content as string}</code>
                    </div>
                  )}

                  {section.type === 'steps' && (
                    <div className="space-y-4">
                      {(section.content as string[]).map((step, sIdx) => (
                        <div key={sIdx} className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 items-start">
                          <div className="w-6 h-6 bg-slate-800 text-white rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold mt-1">
                            {sIdx + 1}
                          </div>
                          <p className="text-slate-700 font-medium">{step}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            }) : (
              <div className="text-center py-20 text-slate-400 italic">
                Mode {activeMode} belum tersedia untuk materi ini.
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Materi Belajar</h1>
          <p className="text-slate-500">Pilih materi dan gunakan mode belajar yang sesuai.</p>
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Cari materi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-80 px-4 py-2 pl-10 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <span className="absolute left-3 top-2.5 text-slate-400 text-lg">🔍</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['Semua', 'SD', 'SMP', 'SMA', 'S1', 'S2', 'S3'].map(g => (
          <button
            key={g}
            onClick={() => setSelectedGrade(g as any)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
              selectedGrade === g 
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' 
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.map(lesson => (
          <div 
            key={lesson.id} 
            onClick={() => setSelectedLesson(lesson)}
            className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-150 transition-transform text-7xl">{lesson.icon}</div>
            <div className="flex justify-between items-start mb-6">
              <span className="text-4xl bg-indigo-50 w-16 h-16 flex items-center justify-center rounded-2xl group-hover:bg-indigo-100 transition-colors">{lesson.icon}</span>
              <div className="flex flex-col items-end">
                <span className={`text-[9px] uppercase tracking-widest font-black px-2 py-0.5 rounded-md border ${DIFFICULTY_COLORS[lesson.difficulty]}`}>
                  {lesson.difficulty}
                </span>
                <span className="text-[10px] font-bold text-slate-400 mt-1">{lesson.grade}</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">{lesson.title}</h3>
            <p className="text-sm text-slate-500 mb-6 line-clamp-2 flex-grow">{lesson.description}</p>
            <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{lesson.category}</span>
              <span className="text-indigo-600 font-bold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Mulai Belajar <span>→</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LessonLibrary;
