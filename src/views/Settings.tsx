import { useState } from 'react';
import { AccessibilitySettings } from '../App';

interface SettingsProps {
  settings: AccessibilitySettings;
  setSettings: (settings: AccessibilitySettings | ((prev: AccessibilitySettings) => AccessibilitySettings)) => void;
}

export default function Settings({ settings, setSettings }: SettingsProps) {
  const toggleSetting = (key: keyof AccessibilitySettings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const engineModes = ['Deep Educational Learning', 'Speed Reading Mode', 'Research Explorer', 'Memorization Coach'];
  const [engineMode, setEngineMode] = useState(0);
  const [showEngineDropdown, setShowEngineDropdown] = useState(false);

  return (
    <div className="max-w-7xl mx-auto w-full px-6 py-8">
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900 mb-2">Adaptive Profile Settings</h1>
          <p className="text-slate-500 max-w-2xl">Tailor your digital environment to your unique cognitive needs. These settings synchronize across all certified educational platforms.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => {
              setSettings({ dyslexiaFont: false, readingRuler: false, highContrast: false, focusSilencer: false, lineSpacing: 1.8, textContrast: 85, intervalMode: '45/10', customInterval: null });
              alert("Settings reset to defaults.");
            }}
            className="px-4 py-2 rounded-lg border border-slate-200 font-medium text-sm hover:bg-slate-50 transition-colors"
          >
            Reset Defaults
          </button>
          <button 
            onClick={() => alert("Profile successfully saved and synchronized across your devices.")}
            className="bg-primary text-white px-6 py-2 rounded-lg font-bold text-sm shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
          >
            Save Profile
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Active Engine</h3>
              <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded uppercase tracking-wider">Operational</span>
            </div>
            <div className="flex flex-col items-center py-4">
              <div className="relative size-40 flex items-center justify-center">
                <svg className="size-full transform -rotate-90">
                  <circle className="text-slate-100" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" strokeWidth="8"></circle>
                  <circle className="text-primary" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" strokeDasharray="440" strokeDashoffset="44" strokeWidth="8"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-black text-primary">98%</span>
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Efficiency</span>
                </div>
              </div>
            </div>
            <div className="space-y-4 mt-6">
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">bolt</span>
                  <span className="text-sm font-medium">Cognitive Load</span>
                </div>
                <span className="text-sm font-bold text-green-600">Optimal</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">analytics</span>
                  <span className="text-sm font-medium">Attention Index</span>
                </div>
                <span className="text-sm font-bold">84/100</span>
              </div>
            </div>
          </div>

          <div className="bg-primary p-6 rounded-xl text-white overflow-hidden relative group">
            <div className="relative z-10">
              <h4 className="font-bold text-lg mb-2">Engine Mode</h4>
              <p className="text-primary-200 text-sm mb-4">Current: <span className="text-white font-bold italic">{engineModes[engineMode]}</span></p>
              <div className="relative">
                <button
                  onClick={() => setShowEngineDropdown(!showEngineDropdown)}
                  className="w-full bg-white/20 hover:bg-white/30 transition-colors py-2 rounded-lg text-sm font-bold backdrop-blur-md border border-white/10 flex items-center justify-between px-4"
                >
                  <span>Switch Engine Mode</span>
                  <span className="material-symbols-outlined text-sm">{showEngineDropdown ? 'expand_less' : 'expand_more'}</span>
                </button>
                {showEngineDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl overflow-hidden z-20">
                    {engineModes.map((m, i) => (
                      <button
                        key={i}
                        onClick={() => { setEngineMode(i); setShowEngineDropdown(false); }}
                        className={`w-full text-left px-4 py-3 text-sm font-bold transition-colors ${
                          i === engineMode ? 'bg-primary/10 text-primary' : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-9xl text-white/10 rotate-12 group-hover:rotate-0 transition-transform duration-500">psychology</span>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8 space-y-8">
          <section className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-2xl">visibility</span>
              <h2 className="text-xl font-bold">Visual Cognition</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div>
                  <p className="font-bold">Dyslexia Font</p>
                  <p className="text-xs text-slate-500">Optimized letter shapes</p>
                </div>
                <div 
                  onClick={() => toggleSetting('dyslexiaFont')}
                  className={`relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full cursor-pointer ${settings.dyslexiaFont ? 'bg-primary' : 'bg-slate-200'}`}
                >
                  <span className={`absolute top-1 bg-white size-4 rounded-full knob-3d transition-all ${settings.dyslexiaFont ? 'right-1' : 'left-1'}`}></span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div>
                  <p className="font-bold">Reading Ruler</p>
                  <p className="text-xs text-slate-500">Line isolation mask</p>
                </div>
                <div 
                  onClick={() => toggleSetting('readingRuler')}
                  className={`relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full cursor-pointer ${settings.readingRuler ? 'bg-primary' : 'bg-slate-200'}`}
                >
                  <span className={`absolute top-1 bg-white size-4 rounded-full knob-3d transition-all ${settings.readingRuler ? 'right-1' : 'left-1'}`}></span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-xs">format_line_spacing</span>
                    Line Spacing
                  </label>
                  <span className="text-xs font-bold text-primary px-2 py-1 bg-primary/10 rounded">{settings.lineSpacing.toFixed(1)}x</span>
                </div>
                <input 
                  type="range" 
                  min="1" max="3" step="0.1" 
                  value={settings.lineSpacing} 
                  onChange={(e) => setSettings(prev => ({ ...prev, lineSpacing: parseFloat(e.target.value) }))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer slider-thumb" 
                />
              </div>
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-xs">format_size</span>
                    Text Contrast Intensity
                  </label>
                  <span className="text-xs font-bold text-primary px-2 py-1 bg-primary/10 rounded">{settings.textContrast}%</span>
                </div>
                <input 
                  type="range" 
                  min="10" max="100" 
                  value={settings.textContrast} 
                  onChange={(e) => setSettings(prev => ({ ...prev, textContrast: parseInt(e.target.value) }))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer slider-thumb" 
                />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-2xl">center_focus_strong</span>
              <h2 className="text-xl font-bold">ADHD Attention Flow</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary">
                    <span className="material-symbols-outlined">volume_off</span>
                  </div>
                  <div 
                    onClick={() => toggleSetting('focusSilencer')}
                    className={`relative inline-block w-14 h-7 transition duration-200 ease-in-out rounded-full cursor-pointer ${settings.focusSilencer ? 'bg-primary' : 'bg-slate-200'}`}
                  >
                    <span className={`absolute top-1 bg-white size-5 rounded-full knob-3d transition-all ${settings.focusSilencer ? 'right-1' : 'left-1'}`}></span>
                  </div>
                </div>
                <h4 className="font-bold mb-1">Focus Silencer</h4>
                <p className="text-xs text-slate-500 mb-4">Adaptive notification masking based on current cognitive workload.</p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold">AI ASSISTED</span>
                  <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold">DYNAMIC</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary">
                    <span className="material-symbols-outlined">contrast</span>
                  </div>
                  <div 
                    onClick={() => toggleSetting('highContrast')}
                    className={`relative inline-block w-14 h-7 transition duration-200 ease-in-out rounded-full cursor-pointer ${settings.highContrast ? 'bg-primary' : 'bg-slate-200'}`}
                  >
                    <span className={`absolute top-1 bg-white size-5 rounded-full knob-3d transition-all ${settings.highContrast ? 'right-1' : 'left-1'}`}></span>
                  </div>
                </div>
                <h4 className="font-bold mb-1">High Contrast Mode</h4>
                <p className="text-xs text-slate-500 mb-4">Reduces cognitive fatigue by increasing UI separation and visual hierarchy.</p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold">VISUAL AID</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl text-white flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-4xl text-primary">timer</span>
                <div>
                  <p className="font-bold text-lg leading-tight">Attention Interval</p>
                  <p className="text-slate-400 text-sm italic">Automated 5-min micro-breaks every 25 mins.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setSettings(prev => ({ ...prev, intervalMode: '25/5' }))}
                  className={`px-4 py-2 rounded text-sm font-bold transition-colors ${
                    settings.intervalMode === '25/5' ? 'bg-primary text-white' : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >25/5</button>
                <button
                  onClick={() => setSettings(prev => ({ ...prev, intervalMode: '45/10' }))}
                  className={`px-4 py-2 rounded text-sm font-bold transition-colors ${
                    settings.intervalMode === '45/10' ? 'bg-primary text-white' : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >45/10</button>
                <button
                  onClick={() => {
                    const w = prompt('Work duration (mins):', '30');
                    const r = prompt('Rest duration (mins):', '5');
                    if (w && r && !isNaN(+w) && !isNaN(+r)) {
                      setSettings(prev => ({ ...prev, customInterval: { work: +w, rest: +r }, intervalMode: 'custom' }));
                    }
                  }}
                  className={`px-4 py-2 rounded text-sm font-bold transition-colors ${
                    settings.intervalMode === 'custom' ? 'bg-primary text-white' : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >{settings.intervalMode === 'custom' && settings.customInterval ? `${settings.customInterval.work}/${settings.customInterval.rest}` : 'Custom'}</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
