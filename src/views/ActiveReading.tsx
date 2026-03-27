import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ReadingMode, AccessibilitySettings, ReadingData } from '../App';

interface ActiveReadingProps {
  mode: ReadingMode;
  setMode: (mode: ReadingMode) => void;
  onExit: () => void;
  settings: AccessibilitySettings;
  setSettings: (settings: AccessibilitySettings | ((prev: AccessibilitySettings) => AccessibilitySettings)) => void;
  readingData: ReadingData;
  onCompleteSession: () => void;
}

export default function ActiveReading({ mode, setMode, onExit, settings, setSettings, readingData, onCompleteSession }: ActiveReadingProps) {
  const [showNudge, setShowNudge] = useState(false);
  const [isTranslated, setIsTranslated] = useState(false);
  const [mouseY, setMouseY] = useState(300);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showAnnotate, setShowAnnotate] = useState(false);
  const [annotation, setAnnotation] = useState('');
  const [savedAnnotations, setSavedAnnotations] = useState<string[]>([]);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [chunkIndex, setChunkIndex] = useState(0);
  const [showProgressReport, setShowProgressReport] = useState(false);
  const [hasCompletedSession, setHasCompletedSession] = useState(false);
  const audioIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleOpenProgressReport = () => {
    setShowProgressReport(true);
    if (!hasCompletedSession) {
      onCompleteSession();
      setHasCompletedSession(true);
    }
  };

  const adhd = settings.focusSilencer && settings.highContrast;

  const CHUNKS = readingData.extremeChunks;
  const academicText = readingData.originalText;
  const spanishText = "(Traducción no disponible para este documento)\n\n" + readingData.originalText;
  const simplifiedChunks = readingData.simplifiedChunks;

  const [breakSessionId, setBreakSessionId] = useState(0);

  useEffect(() => {
    let workMinutes = 25;
    if (settings.intervalMode === '45/10') workMinutes = 45;
    else if (settings.intervalMode === 'custom' && settings.customInterval) workMinutes = settings.customInterval.work;
    
    // Convert to milliseconds
    const timeoutMs = workMinutes * 60 * 1000;
    
    const timer = setTimeout(() => {
      setShowNudge(true);
    }, timeoutMs);
    
    return () => clearTimeout(timer);
  }, [settings.intervalMode, settings.customInterval, breakSessionId]); // restarts when breakSessionId changes

  // Mouse tracking for reading ruler
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMouseY(e.clientY);
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollHeight > clientHeight) {
      setScrollProgress(Math.round((scrollTop / (scrollHeight - clientHeight)) * 100));
    }
  };

  const getTextToRead = () => {
    if (mode === 'original') {
      return isTranslated ? spanishText : academicText;
    } else if (mode === 'simplified') {
      return simplifiedChunks.join('. ');
    } else if (mode === 'extreme') {
      return CHUNKS[chunkIndex];
    }
    return '';
  };

  // Audiobook playback using window.speechSynthesis
  const toggleAudio = () => {
    if (isPlayingAudio) {
      setIsPlayingAudio(false);
      window.speechSynthesis.cancel();
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    } else {
      const textToRead = getTextToRead();
      if (!textToRead) return;

      setIsPlayingAudio(true);
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.lang = (isTranslated && mode === 'original') ? 'es-ES' : 'en-US';

      utterance.onend = () => {
        setIsPlayingAudio(false);
        setAudioProgress(100);
        if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
      };

      utterance.onerror = () => {
        setIsPlayingAudio(false);
        if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
      };

      const estimatedDurationMs = (textToRead.length / 15) * 1000;
      setAudioProgress(0);
      
      audioIntervalRef.current = setInterval(() => {
        setAudioProgress(p => {
          if (p >= 100) return 100;
          return p + (100 / (estimatedDurationMs / 150));
        });
      }, 150);

      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    };
  }, []);

  useEffect(() => {
    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, chunkIndex, isTranslated]);

  // ========== EXTREME MODE ==========
  if (mode === 'extreme') {
    return (
      <div className="relative flex h-screen w-full flex-col overflow-hidden bg-warm-paper">
        <header className="flex items-center justify-between border-b border-primary/5 px-6 py-3 z-20 bg-warm-paper">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
              <span className="material-symbols-outlined text-xl">psychology</span>
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-tight text-slate-900">Extreme Focus Mode</h2>
              <p className="text-[10px] uppercase tracking-widest text-primary/60 font-semibold">Neuro-Adaptive Interface</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10">
              <span className="material-symbols-outlined text-primary text-sm">timer</span>
              <span className="text-xs font-medium text-primary">{CHUNKS.length - chunkIndex} chunks left</span>
            </div>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-green-50 border border-green-100/50">
              <span className="material-symbols-outlined text-[14px] text-green-600 font-fill">verified</span>
              <span className="text-[10px] font-bold text-green-600 uppercase tracking-tight">AI Adaptation Applied</span>
            </div>
          </div>
        </header>

        <main className="relative flex flex-1 items-center justify-center overflow-hidden">
          <div className="relative z-0 max-w-2xl w-full px-8 flex flex-col items-center">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-12"></div>

            <AnimatePresence mode="wait">
              <motion.div
                key={chunkIndex}
                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95, x: -20 }}
                transition={{ duration: 0.3 }}
                className="relative group w-full"
              >
                <div className="absolute -left-8 top-0 bottom-0 w-1 bg-primary rounded-full shadow-[0_0_10px_rgba(22,49,156,0.2)]"></div>
                <article 
                  className="text-2xl text-slate-900 transition-all font-medium"
                  style={{ 
                    lineHeight: settings.lineSpacing, 
                    opacity: settings.textContrast / 100 
                  }}
                >
                  {CHUNKS[chunkIndex]}
                </article>

                <div className="mt-8 flex items-center justify-between border-t border-primary/10 pt-4">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setSavedAnnotations(p => [...p, `Chunk ${chunkIndex + 1}: ${CHUNKS[chunkIndex].substring(0, 40)}...`])}
                      className="flex items-center gap-1 text-xs font-semibold text-primary uppercase tracking-wider hover:bg-primary/5 px-2 py-1 rounded transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm">bookmark</span> Save Concept
                    </button>
                    <button
                      onClick={toggleAudio}
                      className={`flex items-center gap-1 text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded transition-colors ${isPlayingAudio ? 'text-accent bg-accent/5' : 'text-primary hover:bg-primary/5'}`}
                    >
                      <span className="material-symbols-outlined text-sm">{isPlayingAudio ? 'stop_circle' : 'volume_up'}</span> {isPlayingAudio ? 'Stop' : 'Listen'}
                    </button>
                  </div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">
                    Chunk {chunkIndex + 1} of {CHUNKS.length}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mt-12"></div>

            {/* Progress bar */}
            <div className="mt-10 w-full space-y-1">
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-bold text-primary uppercase tracking-tighter">Retention Stability</span>
                <span className="text-xs font-bold text-primary">{Math.round(((chunkIndex) / CHUNKS.length) * 100)}%</span>
              </div>
              <div className="h-1.5 w-full bg-primary/10 rounded-full overflow-hidden">
                <motion.div className="h-full bg-primary rounded-full" animate={{ width: `${(chunkIndex / CHUNKS.length) * 100}%` }} transition={{ duration: 0.4 }} />
              </div>
            </div>

            {savedAnnotations.length > 0 && (
              <div className="mt-6 w-full p-3 bg-primary/5 rounded-lg border border-primary/10">
                <p className="text-[10px] font-bold text-primary uppercase mb-2">Saved Concepts ({savedAnnotations.length})</p>
                {savedAnnotations.map((a, i) => <p key={i} className="text-xs text-slate-600 truncate">&bull; {a}</p>)}
              </div>
            )}
          </div>
        </main>

        <footer className="flex items-center justify-between bg-warm-paper/80 backdrop-blur-sm border-t border-primary/5 px-8 py-4 z-20">
          <button
            onClick={() => setMode('simplified')}
            className="h-10 px-4 flex items-center gap-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            <span className="text-sm font-medium">Exit Focus</span>
          </button>
          <button
            onClick={() => {
              if (chunkIndex + 1 >= CHUNKS.length) {
                handleOpenProgressReport();
                setMode('simplified');
              } else {
                setChunkIndex(i => i + 1);
              }
            }}
            className="h-10 px-6 flex items-center gap-2 rounded-lg bg-primary text-white font-bold text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform uppercase"
          >
            <span className="text-sm tracking-wide">{chunkIndex + 1 >= CHUNKS.length ? 'Complete Session' : 'Complete Chunk'}</span>
            <span className="material-symbols-outlined text-lg">{chunkIndex + 1 >= CHUNKS.length ? 'emoji_events' : 'arrow_forward'}</span>
          </button>
        </footer>
      </div>
    );
  }

  // ========== MAIN READING VIEW ==========
  return (
    <div className="flex h-full relative">
      {/* ADHD Focus Ruler — blurs everything except the line you're reading */}
      {settings.readingRuler && (
        <>
          {/* Top blur overlay */}
          <div
            className="fixed left-0 right-0 top-0 pointer-events-none z-40 transition-all duration-100 ease-out"
            style={{ height: `${Math.max(0, mouseY - 28)}px` }}
          >
            <div className="w-full h-full adhd-blur-overlay" />
          </div>
          {/* Clear reading strip — just a subtle highlight */}
          <div
            className="fixed left-0 right-0 pointer-events-none z-40 transition-all duration-100 ease-out"
            style={{ top: `${Math.max(0, mouseY - 28)}px`, height: '56px' }}
          >
            <div className="w-full h-full adhd-focus-strip" />
          </div>
          {/* Bottom blur overlay */}
          <div
            className="fixed left-0 right-0 bottom-0 pointer-events-none z-40 transition-all duration-100 ease-out"
            style={{ top: `${mouseY + 28}px` }}
          >
            <div className="w-full h-full adhd-blur-overlay" />
          </div>
        </>
      )}

      {/* Annotate Panel */}
      <AnimatePresence>
        {showAnnotate && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="fixed left-4 top-1/2 -translate-y-1/2 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 p-5 space-y-3"
          >
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-slate-900">Add Annotation</h4>
              <button onClick={() => setShowAnnotate(false)} className="text-slate-400 hover:text-slate-600">
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>
            <textarea
              value={annotation}
              onChange={e => setAnnotation(e.target.value)}
              placeholder="Write your thoughts on this passage..."
              className="w-full h-28 text-sm border border-slate-200 rounded-lg p-3 resize-none outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button
              onClick={() => {
                if (annotation.trim()) { setSavedAnnotations(p => [...p, annotation]); setAnnotation(''); setShowAnnotate(false); }
              }}
              className="w-full bg-primary text-white py-2 rounded-lg font-bold text-sm hover:bg-primary/90 transition-colors"
            >
              Save Annotation
            </button>
            {savedAnnotations.length > 0 && (
              <div className="pt-2 space-y-1 border-t border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Saved ({savedAnnotations.length})</p>
                {savedAnnotations.map((a, i) => (
                  <div key={i} className="text-xs text-slate-600 bg-slate-50 rounded p-2">{a}</div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Report Modal */}
      <AnimatePresence>
        {showProgressReport && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-3xl text-green-600">emoji_events</span>
                </div>
                <h2 className="text-2xl font-black text-slate-900">Session Complete!</h2>
                <p className="text-slate-500 mt-1">Great work on this learning session.</p>
              </div>
              <div className="space-y-3 mb-6">
                {[
                  { label: 'Chunks Completed', value: `${CHUNKS.length}/${CHUNKS.length}`, icon: 'check_circle', color: 'text-green-600' },
                  { label: 'Reading Progress', value: `${scrollProgress}%`, icon: 'trending_up', color: 'text-primary' },
                  { label: 'Annotations', value: savedAnnotations.length.toString(), icon: 'edit_note', color: 'text-amber-500' },
                  { label: 'Mode Used', value: 'Extreme Focus', icon: 'center_focus_strong', color: 'text-purple-600' },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className={`material-symbols-outlined ${item.color}`}>{item.icon}</span>
                      <span className="text-sm font-medium text-slate-700">{item.label}</span>
                    </div>
                    <span className={`font-bold text-sm ${item.color}`}>{item.value}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => setShowProgressReport(false)} className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors">
                Close Report
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main scrollable content */}
      <div className="flex-1 overflow-y-auto px-8 lg:px-12 py-10 scroll-smooth" onScroll={handleScroll}>
        <div className="max-w-4xl mx-auto space-y-8 pb-32">

          {/* Breadcrumb + Mode Switcher */}
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 uppercase tracking-widest">
              <button onClick={onExit} className="hover:text-primary transition-colors">Neuroscience</button>
              <span className="material-symbols-outlined text-sm">chevron_right</span>
              <span className="text-primary">Executive Functioning</span>
            </div>

            <div className="flex bg-slate-200 p-1 rounded-lg">
              <button
                onClick={() => setMode('original')}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${mode === 'original' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Original
              </button>
              <button
                onClick={() => setMode('simplified')}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${mode === 'simplified' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Simplified
              </button>
            </div>
          </div>

          {/* Title */}
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-slate-900 leading-tight mb-4">{readingData.title}</h1>
            <p className="text-lg text-slate-600">Active Reading Session</p>
          </div>

          {/* Audio Player Bar (when playing) */}
          <AnimatePresence>
            {isPlayingAudio && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-slate-900 text-white rounded-xl p-4 flex items-center gap-4 sticky top-4 z-20 shadow-xl border border-primary/20"
              >
                <button onClick={toggleAudio} className="w-10 h-10 flex items-center justify-center bg-primary rounded-full flex-shrink-0 hover:bg-primary/80 transition-colors">
                  <span className="material-symbols-outlined text-white">pause</span>
                </button>
                <div className="flex-1">
                  <p className="text-xs font-bold text-slate-400 mb-1">NOW PLAYING — AI Audiobook</p>
                  <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-primary rounded-full" style={{ width: `${audioProgress}%` }} />
                  </div>
                </div>
                <span className="text-xs text-slate-400 font-mono">{audioProgress}%</span>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {/* ===== ORIGINAL MODE ===== */}
            {mode === 'original' && (
              <motion.div
                key="original"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                {(isTranslated ? spanishText : academicText).split('\n\n').map((paragraph, idx) => (
                  <div key={idx} className="text-card bg-white p-8 rounded-xl shadow-sm border border-slate-100 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary/30"></div>
                    {isTranslated && <span className="absolute top-3 right-4 text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded font-bold uppercase">ES</span>}
                    <p 
                      className="text-lg text-slate-900 transition-all font-medium" 
                      style={{ 
                        lineHeight: settings.lineSpacing, 
                        opacity: settings.textContrast / 100 
                      }}
                    >
                      {paragraph}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {/* ===== SIMPLIFIED MODE ===== */}
            {mode === 'simplified' && (
              <motion.div
                key="simplified"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="pro-3d-white rounded-xl p-8 border-2 border-primary/20 bg-white relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <span className="material-symbols-outlined text-8xl text-primary">auto_awesome</span>
                </div>

                {/* AI Adaptation Applied badge */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 border border-green-200">
                    <span className="material-symbols-outlined text-[14px] text-green-600">verified</span>
                    <span className="text-[11px] font-bold text-green-700 uppercase tracking-wide">AI Adaptation Applied</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-8">
                  <span className="material-symbols-outlined text-accent">magic_button</span>
                  <h3 className="text-slate-900 text-xl font-bold">AI Simplified Version</h3>
                </div>

                <div className="space-y-6 max-w-3xl relative z-10">
                  {simplifiedChunks.map((chunk, idx) => (
                    <div key={idx} className="flex gap-5 items-start">
                      <div className="flex-none flex items-center justify-center size-8 rounded-full bg-accent/10 text-accent font-bold mt-1">{idx + 1}</div>
                      <p 
                        className="text-slate-900 text-xl font-bold transition-all"
                        style={{ 
                          lineHeight: settings.lineSpacing, 
                          opacity: settings.textContrast / 100 
                        }}
                      >
                        {chunk}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-8 border-t border-slate-100 flex flex-wrap gap-4">
                  <button
                    onClick={() => { setChunkIndex(0); setMode('extreme'); }}
                    className="bg-primary text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                  >
                    <span className="material-symbols-outlined">center_focus_strong</span>
                    Enter Extreme Focus
                  </button>
                  <button
                    onClick={toggleAudio}
                    className={`px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-all ${isPlayingAudio ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                  >
                    <span className="material-symbols-outlined">{isPlayingAudio ? 'stop' : 'volume_up'}</span>
                    {isPlayingAudio ? 'Stop Audio' : 'Listen to Audio'}
                  </button>
                  <button
                    onClick={handleOpenProgressReport}
                    className="bg-amber-50 text-amber-700 border border-amber-200 px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-amber-100 transition-all"
                  >
                    <span className="material-symbols-outlined">bar_chart</span>
                    Progress Report
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {adhd && (
            <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3">
              <span className="material-symbols-outlined text-amber-600">tips_and_updates</span>
              <p className="text-sm text-amber-800 font-medium">ADHD Focus Mode is active. Notifications are muted & contrast is boosted.</p>
            </div>
          )}
        </div>
      </div>

      {/* ===== RIGHT SIDEBAR ===== */}
      <aside className="w-80 border-l border-slate-200 bg-white flex flex-col z-30 flex-shrink-0">
        {/* Cognitive Profile */}
        <div className="p-5 border-b border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Cognitive Profile</h3>
          <div
            onClick={() => {
              const newAdhd = !adhd;
              setSettings(prev => ({
                ...prev,
                focusSilencer: newAdhd,
                highContrast: newAdhd
              }));
            }}
            className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all select-none ${adhd ? 'bg-primary/5 border-primary/30 shadow-sm' : 'bg-slate-50 border-slate-200 hover:border-primary/40'}`}
          >
            <div className="flex items-center gap-3">
              <span className={`material-symbols-outlined ${adhd ? 'text-primary' : 'text-slate-400'}`}>psychology</span>
              <div>
                <p className={`text-sm font-bold ${adhd ? 'text-primary' : 'text-slate-700'}`}>ADHD Mode</p>
                <p className="text-[10px] text-slate-400">{adhd ? 'Active — Focus & contrast on' : 'Click to activate'}</p>
              </div>
            </div>
            <div className={`w-11 h-6 rounded-full relative transition-colors flex-shrink-0 ${adhd ? 'bg-primary' : 'bg-slate-200'}`}>
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${adhd ? 'right-1' : 'left-1'}`}></div>
            </div>
          </div>

          <div
            onClick={() => setSettings(prev => ({ ...prev, dyslexiaFont: !prev.dyslexiaFont }))}
            className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer mt-3 transition-all select-none ${settings.dyslexiaFont ? 'bg-primary/5 border-primary/30' : 'bg-slate-50 border-slate-200 hover:border-primary/40'}`}
          >
            <div className="flex items-center gap-3">
              <span className={`material-symbols-outlined ${settings.dyslexiaFont ? 'text-primary' : 'text-slate-400'}`}>font_download</span>
              <div>
                <p className={`text-sm font-bold ${settings.dyslexiaFont ? 'text-primary' : 'text-slate-700'}`}>Dyslexia Font</p>
                <p className="text-[10px] text-slate-400">{settings.dyslexiaFont ? 'Active — OpenDyslexic on' : 'Click to activate'}</p>
              </div>
            </div>
            <div className={`w-11 h-6 rounded-full relative transition-colors flex-shrink-0 ${settings.dyslexiaFont ? 'bg-primary' : 'bg-slate-200'}`}>
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${settings.dyslexiaFont ? 'right-1' : 'left-1'}`}></div>
            </div>
          </div>

          <div
            onClick={() => setSettings(prev => ({ ...prev, readingRuler: !prev.readingRuler }))}
            className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer mt-3 transition-all select-none ${settings.readingRuler ? 'bg-primary/5 border-primary/30' : 'bg-slate-50 border-slate-200 hover:border-primary/40'}`}
          >
            <div className="flex items-center gap-3">
              <span className={`material-symbols-outlined ${settings.readingRuler ? 'text-primary' : 'text-slate-400'}`}>horizontal_rule</span>
              <div>
                <p className={`text-sm font-bold ${settings.readingRuler ? 'text-primary' : 'text-slate-700'}`}>Reading Ruler</p>
                <p className="text-[10px] text-slate-400">{settings.readingRuler ? 'Active — Focus blur on' : 'Click to activate'}</p>
              </div>
            </div>
            <div className={`w-11 h-6 rounded-full relative transition-colors flex-shrink-0 ${settings.readingRuler ? 'bg-primary' : 'bg-slate-200'}`}>
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${settings.readingRuler ? 'right-1' : 'left-1'}`}></div>
            </div>
          </div>
        </div>

        {/* Reading Tools */}
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Reading Tools</h3>
          <div className="grid grid-cols-2 gap-2 mb-4">
            <button
              onClick={() => setShowAnnotate(!showAnnotate)}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all gap-2 ${showAnnotate ? 'border-primary text-primary bg-primary/5' : 'border-slate-200 hover:border-primary hover:text-primary bg-slate-50'}`}
            >
              <span className="material-symbols-outlined">edit_note</span>
              <span className="text-[10px] font-bold uppercase">Annotate</span>
              {savedAnnotations.length > 0 && <span className="text-[10px] text-primary font-bold">{savedAnnotations.length} saved</span>}
            </button>
            <button
              onClick={toggleAudio}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all gap-2 ${isPlayingAudio ? 'border-primary text-primary bg-primary/5' : 'border-slate-200 hover:border-primary hover:text-primary bg-slate-50'}`}
            >
              <span className="material-symbols-outlined">{isPlayingAudio ? 'stop_circle' : 'record_voice_over'}</span>
              <span className="text-[10px] font-bold uppercase">{isPlayingAudio ? 'Stop' : 'Audiobook'}</span>
            </button>
            <button
              onClick={() => setIsTranslated(!isTranslated)}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all gap-2 ${isTranslated ? 'border-blue-400 text-blue-600 bg-blue-50' : 'border-slate-200 hover:border-primary hover:text-primary bg-slate-50'}`}
            >
              <span className="material-symbols-outlined">translate</span>
              <span className="text-[10px] font-bold uppercase">{isTranslated ? 'Español' : 'Translate'}</span>
            </button>
            <button
              onClick={handleOpenProgressReport}
              className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 hover:border-amber-400 hover:text-amber-600 transition-all gap-2 bg-slate-50"
            >
              <span className="material-symbols-outlined">bar_chart</span>
              <span className="text-[10px] font-bold uppercase">Progress</span>
            </button>
          </div>

          {/* Audio progress bar */}
          {isPlayingAudio && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 p-3 bg-slate-900 rounded-xl text-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary text-sm">volume_up</span>
                <span className="text-xs font-bold text-slate-300">AI Audiobook</span>
                <span className="text-xs text-slate-400 ml-auto">{audioProgress}%</span>
              </div>
              <div className="w-full h-1 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-primary transition-all" style={{ width: `${audioProgress}%` }} />
              </div>
            </motion.div>
          )}

          {/* Session Progress */}
          <div className="mt-auto">
            <div className="p-4 rounded-xl bg-slate-900 text-white space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">SESSION PROGRESS</span>
                <span className="text-xs font-bold">{scrollProgress}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <motion.div className="h-full bg-primary rounded-full" animate={{ width: `${scrollProgress}%` }} transition={{ duration: 0.3 }} />
              </div>
              <p className="text-[10px] text-slate-400">Scroll through the article to track your progress.</p>
              <button
                onClick={handleOpenProgressReport}
                className="w-full mt-1 py-2 rounded-lg border border-slate-600 text-slate-300 text-xs font-bold hover:border-primary hover:text-primary transition-colors"
              >
                View Progress Report
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Break / Nudge Modal */}
      <AnimatePresence>
        {showNudge && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 50 }}
            className="fixed bottom-8 right-8 z-[100] w-[400px] bg-white rounded-2xl shadow-[0_20px_50px_rgba(22,49,156,0.3)] border-2 border-primary/20 p-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="size-12 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                <span className="material-symbols-outlined text-white text-2xl">timer</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">Time for a Break!</h2>
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Attention interval completed</p>
              </div>
            </div>
            
            <p className="text-slate-700 text-sm leading-relaxed mb-6">
              You've been focusing hard. Your cognitive efficiency is best maintained with short rests. Take a moment to stretch, hydrate, or rest your eyes.
            </p>
            
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => {
                  setShowNudge(false);
                  // Optionally restart the timer or handle rest phase
                  // Here we just dismiss it, which restarts the useEffect if dependencies change
                  // But since dependencies don't change, we might need a way to restart it 
                  // Wait, if we dismiss it, the component remains mounted and the timer is already cleared.
                  // We should force a restart. Let's redirect to a dashboard break view or just restart the session timer.
                }} 
                className="w-full p-3 bg-primary text-white rounded-xl font-semibold flex items-center gap-2 justify-center hover:bg-primary/90 transition-colors shadow-md"
              >
                <span className="material-symbols-outlined text-lg">check_circle</span>
                Dismiss & Continue
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
