import React, { useState } from 'react';
import SettingsPanel from './components/SettingsPanel';
import InputPanel from './components/InputPanel';
import ResultPanel from './components/ResultPanel';
import { GenerationSettings, AudioResult } from './types';
import { generateSpeech } from './services/geminiService';

const App: React.FC = () => {
  const [settings, setSettings] = useState<GenerationSettings>({
    languageCode: 'vi-VN',
    voiceId: 'Fenrir',
    speed: 1.0,
    pitch: 0,
    isSSMLEnabled: false,
  });

  const [text, setText] = useState('');
  const [result, setResult] = useState<AudioResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!text.trim()) {
      setError("Please enter some text first.");
      return;
    }
    
    setIsLoading(true);
    setError(null);

    try {
      const audioResult = await generateSpeech(
        text,
        settings.voiceId,
        settings.speed,
        settings.pitch,
        settings.isSSMLEnabled,
        settings.languageCode
      );
      setResult(audioResult);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-teal-500/30">
      
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm/50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-teal-600 w-10 h-10 rounded-lg flex items-center justify-center text-xl shadow-lg shadow-teal-500/30 text-white">
              🎙️
            </div>
            <div>
               <h1 className="text-xl font-bold tracking-tight text-slate-900">AI Voice Studio</h1>
               <p className="text-xs text-slate-500 font-medium">Powered by Gemini TTS</p>
            </div>
          </div>
          <div className="hidden md:block text-sm text-slate-500">
             High Fidelity • Multi-lingual • SSML Support
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg flex items-center animate-pulse">
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                {error}
            </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar - Settings */}
          <div className="lg:col-span-4 space-y-6">
            <SettingsPanel settings={settings} onUpdate={setSettings} />
            
             <div className="hidden lg:block">
                 <ResultPanel result={result} settings={settings} />
             </div>
          </div>

          {/* Right Content - Input & (Mobile) Result */}
          <div className="lg:col-span-8 flex flex-col space-y-6">
            <InputPanel 
              text={text} 
              setText={setText} 
              onGenerate={handleGenerate} 
              isLoading={isLoading}
              settings={settings}
            />
             
             {/* Mobile Result Panel */}
             <div className="block lg:hidden">
                 <ResultPanel result={result} settings={settings} />
             </div>
          </div>

        </div>
      </main>
      
      <footer className="border-t border-slate-200 bg-white py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
              <p>© {new Date().getFullYear()} AI Voice Studio. All rights reserved.</p>
              <p className="mt-2 opacity-60">Uses Google Gemini 2.5 Flash Preview TTS Model.</p>
          </div>
      </footer>
    </div>
  );
};

export default App;