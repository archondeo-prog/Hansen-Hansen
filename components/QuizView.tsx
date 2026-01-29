
import React, { useState } from 'react';
import { generateQuizQuestions } from '../services/geminiService';
import { LESSON_CATEGORIES } from '../constants';
import { translations, Language } from '../translations';
import { GradeLevel } from '../types';

interface QuizViewProps {
  language: Language;
}

const QuizView: React.FC<QuizViewProps> = ({ language }) => {
  const t = translations[language].quiz;
  const [questions, setQuestions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [topic, setTopic] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<GradeLevel>('SMA');

  const startQuiz = async (selectedTopic: string) => {
    setIsLoading(true);
    setTopic(selectedTopic);
    const q = await generateQuizQuestions(selectedTopic, language, selectedLevel);
    setQuestions(q);
    setIsLoading(false);
    setCurrentIdx(0);
    setScore(0);
    setShowResult(false);
  };

  const handleAnswer = (idx: number) => {
    if (idx === questions[currentIdx].correctIndex) {
      setScore(score + 1);
    }
    
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setShowResult(true);
    }
  };

  if (isLoading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-500 animate-pulse font-medium">{t.loading}</p>
      </div>
    );
  }

  if (showResult) {
    const feedback = score === 5 ? t.feedback.perfect : score >= 3 ? t.feedback.good : t.feedback.keepTrying;
    return (
      <div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-100 max-w-xl mx-auto text-center space-y-6">
        <div className="text-6xl">🎊</div>
        <h2 className="text-3xl font-bold text-slate-800">{t.finished}</h2>
        <div className="py-8">
          <p className="text-sm text-slate-500 uppercase tracking-widest font-bold mb-2">{t.yourScore}</p>
          <p className="text-6xl font-black text-indigo-600">{score * 20}/100</p>
        </div>
        <p className="text-slate-600">{feedback}</p>
        <button 
          onClick={() => setQuestions([])}
          className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors"
        >
          {t.tryAnother}
        </button>
      </div>
    );
  }

  if (questions.length > 0) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="flex justify-between items-center text-sm font-bold text-slate-400">
          <span>{topic.toUpperCase()} ({selectedLevel})</span>
          <span>{t.questionOf.replace('{current}', (currentIdx + 1).toString()).replace('{total}', questions.length.toString())}</span>
        </div>
        
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-indigo-600 h-full transition-all duration-500" 
            style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          />
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-8">{questions[currentIdx].question}</h2>
          <div className="space-y-4">
            {questions[currentIdx].options.map((opt: string, i: number) => (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                className="w-full p-4 text-left border-2 border-slate-100 rounded-2xl hover:border-indigo-500 hover:bg-indigo-50 transition-all font-medium flex items-center gap-4 group"
              >
                <span className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">{t.title}</h1>
          <p className="text-slate-500">{t.subtitle}</p>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-slate-400 uppercase">Pilih Jenjang Soal:</label>
          <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
            {['SD', 'SMP', 'SMA', 'S1', 'S2', 'S3'].map(lvl => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl as GradeLevel)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedLevel === lvl ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {LESSON_CATEGORIES.map(cat => (
          <div key={cat} className="bg-white p-8 rounded-2xl border border-slate-100 hover:border-indigo-500 transition-all cursor-pointer group" onClick={() => startQuiz(cat)}>
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">
              {cat === 'Aljabar' ? '🔢' : cat === 'Geometri' ? '📐' : cat === 'Kalkulus' ? '📈' : cat === 'Aritmetika' ? '➕' : '🔬'}
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">{cat}</h3>
            <button className="text-sm font-bold text-indigo-600 flex items-center gap-2">{t.start} <span>➜</span></button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizView;
