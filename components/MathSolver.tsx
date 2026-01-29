
import React, { useState, useRef, useEffect } from 'react';
import { solveMathProblem } from '../services/geminiService';
import { ChatMessage, View } from '../types';
import { translations, Language } from '../translations';
import { createLiveSession, audioUtils } from '../services/voiceService';
import AudioVisualizer from './AudioVisualizer';

interface MathSolverProps {
  language: Language;
}

const MathSolver: React.FC<MathSolverProps> = ({ language }) => {
  const t = translations[language].solver;
  
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  // Audio Refs
  const liveSessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  useEffect(() => {
    setMessages([{ role: 'model', text: t.welcome }]);
    return () => stopVoiceMode();
  }, [language]);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const startVoiceMode = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      
      const sessionPromise = createLiveSession({
        onopen: () => {
          setIsVoiceMode(true);
          const source = inputAudioContextRef.current!.createMediaStreamSource(stream);
          const scriptProcessor = inputAudioContextRef.current!.createScriptProcessor(4096, 1, 1);
          
          scriptProcessor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const l = inputData.length;
            const int16 = new Int16Array(l);
            for (let i = 0; i < l; i++) int16[i] = inputData[i] * 32768;
            
            const pcmBlob = {
              data: audioUtils.encodeBase64(new Uint8Array(int16.buffer)),
              mimeType: 'audio/pcm;rate=16000',
            };
            
            sessionPromise.then(session => session.sendRealtimeInput({ media: pcmBlob }));
          };
          
          source.connect(scriptProcessor);
          scriptProcessor.connect(inputAudioContextRef.current!.destination);
        },
        onmessage: async (message: any) => {
          const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
          if (base64Audio) {
            setIsAiSpeaking(true);
            const ctx = audioContextRef.current!;
            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
            
            const buffer = await audioUtils.decodeAudioData(audioUtils.decodeBase64(base64Audio), ctx, 24000);
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            source.connect(ctx.destination);
            source.onended = () => {
              sourcesRef.current.delete(source);
              if (sourcesRef.current.size === 0) setIsAiSpeaking(false);
            };
            source.start(nextStartTimeRef.current);
            nextStartTimeRef.current += buffer.duration;
            sourcesRef.current.add(source);
          }
        },
        onclose: () => stopVoiceMode(),
        onerror: (e: any) => {
          console.error("Live Error", e);
          stopVoiceMode();
        }
      });
      
      liveSessionRef.current = sessionPromise;
    } catch (err) {
      console.error("Mic Error", err);
      alert("Microphone access is required for Voice Mode.");
    }
  };

  const stopVoiceMode = () => {
    setIsVoiceMode(false);
    setIsAiSpeaking(false);
    if (audioContextRef.current) audioContextRef.current.close();
    if (inputAudioContextRef.current) inputAudioContextRef.current.close();
    nextStartTimeRef.current = 0;
    sourcesRef.current.forEach(s => s.stop());
    sourcesRef.current.clear();
  };

  const handleSend = async () => {
    if (!input && !image) return;
    const userMessage: ChatMessage = { role: 'user', text: input, image: image || undefined };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setImage(null);
    setIsLoading(true);

    try {
      const response = await solveMathProblem(input || (language === 'id' ? "Tolong jelaskan soal pada gambar ini." : "Explain the problem in this image."), language, image || undefined);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: t.error }]);
    } finally {
      setIsLoading(false);
      setTimeout(scrollToBottom, 100);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-w-4xl mx-auto">
      <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-slate-200">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${
              msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-800 border border-slate-100'
            }`}>
              {msg.image && (
                <img src={msg.image} alt="User upload" className="max-w-xs rounded-lg mb-3 border border-indigo-400" />
              )}
              <div className="prose prose-slate prose-sm whitespace-pre-wrap">{msg.text}</div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center gap-3">
              <AudioVisualizer active={true} />
              <span className="text-xs text-slate-500 font-medium">{t.thinking}</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-slate-100 rounded-b-2xl shadow-lg relative">
        {isVoiceMode && (
          <div className="absolute inset-0 bg-indigo-900/95 backdrop-blur-md rounded-b-2xl z-20 flex flex-col items-center justify-center text-white space-y-4 animate-in fade-in zoom-in duration-300">
            <div className="relative">
              <div className="w-24 h-24 bg-indigo-500/20 rounded-full flex items-center justify-center animate-pulse">
                <span className="text-5xl">🎓</span>
              </div>
              {isAiSpeaking && <div className="absolute inset-0 border-4 border-white rounded-full animate-ping"></div>}
            </div>
            <p className="font-bold text-xl">Guru Pendamping Aktif</p>
            <AudioVisualizer active={isAiSpeaking} />
            <button 
              onClick={stopVoiceMode}
              className="px-6 py-2 bg-red-500 text-white rounded-full font-bold hover:bg-red-600 transition-colors"
            >
              Matikan Mode Suara
            </button>
          </div>
        )}

        {image && (
          <div className="mb-4 relative inline-block">
            <img src={image} className="w-20 h-20 object-cover rounded-lg border-2 border-indigo-500" />
            <button onClick={() => setImage(null)} className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center hover:bg-red-600">✕</button>
          </div>
        )}
        <div className="flex items-end gap-2">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors"
            title="Upload Image"
          >
            📷
          </button>
          <button 
            onClick={startVoiceMode}
            className="p-3 bg-slate-50 hover:bg-indigo-100 rounded-xl text-indigo-600 transition-colors"
            title="Voice Mode"
          >
            🎙️
          </button>
          <input type="file" hidden ref={fileInputRef} accept="image/*" onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onloadend = () => setImage(reader.result as string);
              reader.readAsDataURL(file);
            }
          }} />
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            placeholder={t.placeholder}
            className="flex-1 p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 resize-none max-h-32"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || (!input && !image)}
            className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-lg shadow-indigo-200"
          >
            🚀
          </button>
        </div>
      </div>
    </div>
  );
};

export default MathSolver;
