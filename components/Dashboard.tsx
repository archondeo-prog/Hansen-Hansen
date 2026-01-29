
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_LESSONS } from '../constants';
import { translations, Language } from '../translations';

interface DashboardProps {
  language: Language;
}

const Dashboard: React.FC<DashboardProps> = ({ language }) => {
  const t = translations[language].dashboard;

  const chartData = [
    { name: t.days[0], score: 40 },
    { name: t.days[1], score: 30 },
    { name: t.days[2], score: 65 },
    { name: t.days[3], score: 50 },
    { name: t.days[4], score: 85 },
    { name: t.days[5], score: 70 },
    { name: t.days[6], score: 90 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold text-slate-800">{t.greeting}</h1>
        <p className="text-slate-500">{t.subGreeting}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl text-blue-600">🏆</div>
          <div>
            <p className="text-sm text-slate-500">{t.totalPoints}</p>
            <p className="text-2xl font-bold text-slate-800">1,250</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl text-green-600">🔥</div>
          <div>
            <p className="text-sm text-slate-500">{t.streak}</p>
            <p className="text-2xl font-bold text-slate-800">5 Days</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-2xl text-purple-600">📖</div>
          <div>
            <p className="text-sm text-slate-500">{t.completed}</p>
            <p className="text-2xl font-bold text-slate-800">12 Topics</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-semibold mb-6">{t.activity}</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-semibold mb-4">{t.recommendation}</h2>
          <div className="space-y-4">
            {MOCK_LESSONS.slice(0, 3).map(lesson => (
              <div key={lesson.id} className="p-3 border border-slate-50 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{lesson.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-medium text-slate-800 text-sm group-hover:text-indigo-600 transition-colors">{lesson.title}</h3>
                    <p className="text-xs text-slate-500">{lesson.grade}</p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 rounded bg-indigo-50 text-indigo-600">{t.learnNow}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-700">{t.viewAll}</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
