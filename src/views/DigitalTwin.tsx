import { motion } from 'motion/react';
import { useState } from 'react';

export default function DigitalTwin() {
  const [activeTab, setActiveTab] = useState<'profile' | 'behavior' | 'predictions'>('profile');

  const cognitiveData = [
    { label: 'Attention', value: 85, color: '#6366f1' },
    { label: 'Retention', value: 72, color: '#8b5cf6' },
    { label: 'Synthesis', value: 64, color: '#ec4899' },
    { label: 'Speed', value: 91, color: '#f59e0b' },
    { label: 'Critical Thinking', value: 78, color: '#10b981' },
  ];

  const behaviorLogs = [
    { day: 'Mon', original: 45, simplified: 20, extreme: 10 },
    { day: 'Tue', original: 30, simplified: 40, extreme: 15 },
    { day: 'Wed', original: 20, simplified: 60, extreme: 30 },
    { day: 'Thu', original: 50, simplified: 25, extreme: 5 },
    { day: 'Fri', original: 40, simplified: 35, extreme: 20 },
  ];

  const suggestions = [
    { 
      id: 1, 
      title: "Review: Synaptic Pruning", 
      reason: "Retention predicted to drop below 60% in 48h", 
      type: "Spaced Repetition", 
      difficulty: "Medium",
      icon: "psychology" 
    },
    { 
      id: 2, 
      title: "Interactive Quiz: Neuroplasticity", 
      reason: "Synthesis score shows 12% improvement potential", 
      type: "Active Recall", 
      difficulty: "High",
      icon: "quiz" 
    },
    { 
      id: 3, 
      title: "Simplified Summary: Glial Cells", 
      reason: "High cognitive load detected during original reading", 
      type: "Concept Consolidation", 
      difficulty: "Low",
      icon: "lightbulb" 
    }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-4xl">psychology_alt</span>
            AI Digital Twin
          </h1>
          <p className="text-slate-500 mt-2 text-lg max-w-2xl">
            Continuously modeling your <span className="text-primary font-bold">learning behavior</span> to deliver predictive personalization beyond static score-based adaptation.
          </p>
        </div>
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-200">
          {(['profile', 'behavior', 'predictions'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === tab ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: Charts */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          {activeTab === 'profile' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl overflow-hidden relative"
            >
              <div className="relative z-10 grid grid-cols-12 gap-10">
                <div className="col-span-12 md:col-span-7">
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">analytics</span>
                    Behavioral Cognitive Modeling
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="relative size-64 mx-auto">
                      {/* Radar Chart */}
                      <svg viewBox="0 0 100 100" className="size-full overflow-visible">
                        <circle cx="50" cy="50" r="50" fill="none" stroke="#f1f5f9" strokeWidth="0.5" />
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="0.5" />
                        <circle cx="50" cy="50" r="30" fill="none" stroke="#f1f5f9" strokeWidth="0.5" />
                        <circle cx="50" cy="50" r="20" fill="none" stroke="#f1f5f9" strokeWidth="0.5" />
                        {[0, 72, 144, 216, 288].map((angle, i) => (
                          <line 
                            key={i}
                            x1="50" y1="50" 
                            x2={50 + 50 * Math.cos((angle - 90) * Math.PI / 180)} 
                            y2={50 + 50 * Math.sin((angle - 90) * Math.PI / 180)}
                            stroke="#f1f5f9" strokeWidth="0.5"
                          />
                        ))}
                        <motion.path 
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          d={`M 50 ${50 - cognitiveData[0].value * 0.5} 
                             L ${50 + cognitiveData[1].value * 0.5 * Math.cos((72 - 90) * Math.PI / 180)} ${50 + cognitiveData[1].value * 0.5 * Math.sin((72 - 90) * Math.PI / 180)}
                             L ${50 + cognitiveData[2].value * 0.5 * Math.cos((144 - 90) * Math.PI / 180)} ${50 + cognitiveData[2].value * 0.5 * Math.sin((144 - 90) * Math.PI / 180)}
                             L ${50 + cognitiveData[3].value * 0.5 * Math.cos((216 - 90) * Math.PI / 180)} ${50 + cognitiveData[3].value * 0.5 * Math.sin((216 - 90) * Math.PI / 180)}
                             L ${50 + cognitiveData[4].value * 0.5 * Math.cos((288 - 90) * Math.PI / 180)} ${50 + cognitiveData[4].value * 0.5 * Math.sin((288 - 90) * Math.PI / 180)}
                             Z`}
                          fill="rgba(99, 102, 241, 0.2)"
                          stroke="#6366f1"
                          strokeWidth="2"
                        />
                      </svg>
                      {cognitiveData.map((d, i) => {
                        const angle = [0, 72, 144, 216, 288][i];
                        const x = 50 + 60 * Math.cos((angle - 90) * Math.PI / 180);
                        const y = 50 + 60 * Math.sin((angle - 90) * Math.PI / 180);
                        return (
                          <div key={i} className="absolute text-[8px] font-black uppercase text-slate-400 tracking-tighter text-center w-20"
                            style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}>
                            {d.label}
                          </div>
                        )
                      })}
                    </div>
                    <div className="space-y-4">
                      {cognitiveData.slice(0, 3).map((d, i) => (
                        <div key={i} className="space-y-1">
                          <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                            <span>{d.label}</span>
                            <span style={{ color: d.color }}>{d.value}%</span>
                          </div>
                          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${d.value}%` }} className="h-full rounded-full" style={{ backgroundColor: d.color }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="col-span-12 md:col-span-5 bg-slate-50 rounded-2xl p-6 border border-slate-100">
                  <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-primary">monitoring</span>
                    Live Behavioral Signals
                  </h4>
                  <div className="space-y-4">
                    {[
                      { label: "Reading Cadence", value: "Stable", score: 92, icon: "speed" },
                      { label: "Context Switching", value: "Minimal", score: 85, icon: "swap_calls" },
                      { label: "Synthesis Latency", value: "Moderate", score: 71, icon: "timer" },
                      { label: "Regression Rate", value: "Low", score: 88, icon: "replay" }
                    ].map((signal, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm border border-slate-100/50">
                        <div className="flex items-center gap-3">
                          <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined text-sm">{signal.icon}</span>
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-900">{signal.label}</p>
                            <p className="text-[10px] text-slate-500">{signal.value}</p>
                          </div>
                        </div>
                        <span className="text-xs font-black text-primary bg-primary/10 px-2 py-1 rounded-full">{signal.score}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-2">
                    <span className="px-3 py-1 bg-green-500/10 text-green-600 text-[10px] font-bold rounded-full border border-green-500/20">Active Prediction Engine</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'behavior' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl"
            >
              <h3 className="text-xl font-bold mb-8 flex items-center justify-between">
                Learning Mode Distribution
                <span className="text-sm font-normal text-slate-400">Past 5 Days</span>
              </h3>
              <div className="h-64 flex items-end justify-around gap-2 px-4">
                {behaviorLogs.map((log, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-3">
                    <div className="w-full max-w-[40px] flex flex-col-reverse gap-1 h-48 rounded-t-xl overflow-hidden">
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${log.extreme}%` }}
                        className="bg-purple-500 w-full"
                      />
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${log.simplified}%` }}
                        className="bg-primary w-full"
                      />
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${log.original}%` }}
                        className="bg-slate-300 w-full"
                      />
                    </div>
                    <span className="text-xs font-bold text-slate-400 uppercase">{log.day}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex gap-6 justify-center">
                <div className="flex items-center gap-2">
                  <div className="size-3 bg-slate-300 rounded-full"></div>
                  <span className="text-[10px] font-black text-slate-500 uppercase">Original</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="size-3 bg-primary rounded-full"></div>
                  <span className="text-[10px] font-black text-slate-500 uppercase">Simplified</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="size-3 bg-purple-500 rounded-full"></div>
                  <span className="text-[10px] font-black text-slate-500 uppercase">Extreme</span>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'predictions' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl"
            >
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">psychology</span>
                Behavior-Driven Retention Curve
              </h3>
              <p className="text-slate-500 text-sm mb-8">
                Predictive model based on <span className="text-slate-900 font-bold">reading velocity</span> and <span className="text-slate-900 font-bold">content-interaction patterns</span>, rather than static assessment scores.
              </p>
              
              <div className="h-64 relative bg-slate-50/50 rounded-2xl border border-slate-100 p-6 overflow-hidden">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full overflow-visible">
                  {[25, 50, 75].map(v => (
                    <line key={v} x1="0" y1={v} x2="100" y2={v} stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="2,2" />
                  ))}
                  
                  <motion.path 
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2 }}
                    d={`M 0 10 Q 20 40 100 60`}
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="transform translate-y-0"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
                
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none p-6 text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                  <div className="flex justify-between items-start">
                    <span>100% Retention</span>
                    <span>Knowledge Acquisition</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>50%</span>
                    <div className="flex flex-col items-end">
                      <span className="text-primary">Personalized Intervention</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-end">
                    <span>0%</span>
                    <span>30 Days Post-Learning</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Critical Point</p>
                  <p className="text-xl font-black text-slate-900">4.2 Days</p>
                  <p className="text-xs text-slate-500">Until intervention needed</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Mastery Path</p>
                  <p className="text-xl font-black text-slate-900">78%</p>
                  <p className="text-xs text-slate-500">Above average retention</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Burnout Risk</p>
                  <p className="text-xl font-black text-green-600">Low</p>
                  <p className="text-xs text-slate-500">Capacity stable</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Right Column: Recommendations */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">auto_awesome</span>
                Smart Revision
              </h3>
              <div className="space-y-4">
                {suggestions.map((item) => (
                  <motion.div 
                    key={item.id}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/5 cursor-pointer transition-colors"
                  >
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                        <span className="material-symbols-outlined">{item.icon}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-sm leading-tight">{item.title}</h4>
                        <p className="text-[10px] text-white/50 mt-1 uppercase font-bold tracking-wider">{item.type}</p>
                        <p className="text-xs text-primary-200 mt-2 line-clamp-2">{item.reason}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <button className="w-full mt-8 bg-primary text-white py-4 rounded-2xl font-bold hover:shadow-xl hover:shadow-primary/30 transition-all flex items-center justify-center gap-2">
                <span>Generate New Lesson Plan</span>
                <span className="material-symbols-outlined text-sm">magic_button</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl">
            <h3 className="text-lg font-bold mb-4">Twin Status</h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <div className="size-16 rounded-full bg-slate-100 flex items-center justify-center border-4 border-slate-50">
                  <span className="material-symbols-outlined text-3xl text-slate-400">person</span>
                </div>
                <div className="absolute -bottom-1 -right-1 size-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                  <div className="size-2 bg-white rounded-full animate-pulse"></div>
                </div>
              </div>
              <div>
                <p className="font-bold tracking-tight">Model V2.4-Alpha</p>
                <p className="text-[10px] text-slate-400 italic uppercase font-bold">Syncing behavior data...</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 font-medium">Last Sync</span>
                <span className="font-bold">2.4m ago</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 font-medium">Data Points</span>
                <span className="font-bold">14,802</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 font-medium">Model Accuracy</span>
                <span className="font-bold text-green-600">94.2%</span>
              </div>
            </div>
          </div>

          <div className="bg-primary/5 rounded-3xl p-6 border border-primary/20">
            <h4 className="text-xs font-black text-primary uppercase tracking-widest mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">info</span>
              The Predictive Advantage
            </h4>
            <p className="text-[11px] text-slate-600 leading-relaxed italic">
              "Traditional systems adapt based on what you got wrong. <span className="font-bold text-slate-800">Your Twin</span> adapts based on <span className="font-bold text-slate-800">how you learn</span>—capturing focus drift and comprehension latency before they impact your score."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
