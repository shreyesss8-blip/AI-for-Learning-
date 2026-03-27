import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import ActiveReading from './views/ActiveReading';
import Settings from './views/Settings';
import DigitalTwin from './views/DigitalTwin';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import ImportModal from './components/ImportModal';
import UpgradeModal from './components/UpgradeModal';

export type ViewState = 'login' | 'dashboard' | 'reading' | 'settings' | 'twin';
export type ReadingMode = 'original' | 'simplified' | 'extreme';

export interface AccessibilitySettings {
  dyslexiaFont: boolean;
  readingRuler: boolean;
  highContrast: boolean;
  focusSilencer: boolean;
  lineSpacing: number;
  textContrast: number;
  intervalMode: '25/5' | '45/10' | 'custom';
  customInterval: { work: number; rest: number } | null;
}

export interface ReadingData {
  title: string;
  originalText: string;
  simplifiedChunks: string[];
  extremeChunks: string[];
}

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('login');
  const [readingMode, setReadingMode] = useState<ReadingMode>('original');
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  
  const [papersRead, setPapersRead] = useState(12);
  const [streak, setStreak] = useState(14);
  const [moduleProgress, setModuleProgress] = useState(75);

  const handleSessionComplete = () => {
    setPapersRead(prev => prev + 1);
    setStreak(prev => prev + 1);
    setModuleProgress(prev => Math.min(100, prev + 25));
  };

  const defaultReadingData: ReadingData = {
    title: "The Neuroplasticity of Attentional Control",
    originalText: `Neuroplasticity, also known as neural plasticity, or brain plasticity, is the fundamental biological process through which neural networks in the human encephalon undergo structural and functional modifications in response to extrinsic stimuli or intrinsic cognitive shifts. These manifestations of adaptivity range from the potentiation of individual neuron pathways through modulation of synaptic strength, to systematic large-scale adjustments such as cortical remapping. The cellular mechanisms involved often necessitate the upregulation of specific neurotrophic factors, facilitating the dynamic reorganization of the central nervous system's architecture across the lifespan.\n\nThe human prefrontal cortex (PFC) serves as the primary hub for executive function. When processing complex academic texts, the brain must balance intrinsic cognitive load with extraneous stimuli. Research indicates that individuals with variations in the DRD4 gene exhibit distinct patterns of dopaminergic regulation during sustained focus tasks.\n\nActive reading strategies, such as the SQ3R method, leverage the neuroplastic nature of the hippocampus to encode information into long-term memory. However, the efficiency of this process is heavily dependent on the reader's metacognitive awareness—the ability to monitor one's own level of comprehension in real-time.\n\nBy utilizing sensory-specific anchors, like the Frosted Ruler technique, readers can mitigate the effects of visual stress and "skipping" often associated with hyper-dynamic attention profiles. This creates a physiological grounding effect, allowing for deeper semantic integration.`,
    simplifiedChunks: [
      "Your brain isn't fixed; it changes and grows based on what you do and learn. This is called neuroplasticity.",
      "Brain cells build new paths or strengthen existing ones when you practice something repeatedly.",
      "If one area of the brain is damaged, other parts can take over its jobs through Reorganization.",
      "This process happens throughout your whole life, not just when you are a child.",
      "The prefrontal cortex helps you focus, plan, and manage complex tasks like reading.",
      "Active reading with strategies like SQ3R helps move information into your long-term memory.",
    ],
    extremeChunks: [
      "In the context of neuro-adaptive learning, the cognitive load is minimized by isolating single information chunks. This \"Extreme Focus\" state allows the prefrontal cortex to dedicate maximum resources to the current synthesis task.",
      "Neuroplasticity describes the brain's remarkable ability to reorganize itself by forming new neural connections throughout life, adapting to new experiences, learning, and changes in the environment.",
      "The hippocampus, critical for memory formation, undergoes neurogenesis even in adulthood. Active recall and spaced repetition dramatically accelerate the encoding of new information into long-term memory.",
      "Synaptic pruning, the process of eliminating less-used neural connections, peaks during adolescence. This refinement makes the remaining pathways more efficient and is essential for mature cognitive function.",
      "The prefrontal cortex governs executive function: planning, decision-making, and moderating social behavior. Its development continues into the mid-twenties, explaining why impulsivity is common in adolescence.",
    ]
  };

  const [readingData, setReadingData] = useState<ReadingData>(defaultReadingData);

  const [settings, setSettings] = useState<AccessibilitySettings>({
    dyslexiaFont: false,
    readingRuler: false,
    highContrast: false,
    focusSilencer: false,
    lineSpacing: 1.8,
    textContrast: 85,
    intervalMode: '45/10',
    customInterval: null,
  });

  const handleLogin = () => setCurrentView('dashboard');

  if (currentView === 'login') {
    return <Login onLogin={handleLogin} />;
  }

  if (currentView === 'reading' && readingMode === 'extreme') {
    return (
      <ActiveReading 
        mode={readingMode} 
        setMode={setReadingMode} 
        onExit={() => setCurrentView('dashboard')}
        settings={settings}
        setSettings={setSettings}
        readingData={readingData}
        onCompleteSession={handleSessionComplete}
      />
    );
  }

  return (
    <div className={`flex h-screen overflow-hidden ${settings.dyslexiaFont ? 'font-sans' : 'font-display'} ${settings.highContrast ? 'contrast-125' : ''}`}>
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} onOpenUpgrade={() => setIsUpgradeModalOpen(true)} />
      
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <TopNav 
          currentView={currentView} 
          onOpenImport={() => setIsImportModalOpen(true)} 
          setCurrentView={setCurrentView}
          readingData={readingData}
        />
        
        <main className="flex-1 overflow-y-auto bg-slate-50/50">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="h-full"
            >
              {currentView === 'dashboard' && (
                <Dashboard 
                  onOpenReading={() => setCurrentView('reading')}
                  onOpenTwin={() => setCurrentView('twin')}
                  papersRead={papersRead}
                  streak={streak}
                  moduleProgress={moduleProgress}
                />
              )}
              {currentView === 'reading' && (
                <ActiveReading 
                  mode={readingMode} 
                  setMode={setReadingMode} 
                  onExit={() => setCurrentView('dashboard')}
                  settings={settings}
                  setSettings={setSettings}
                  readingData={readingData}
                  onCompleteSession={handleSessionComplete}
                />
              )}
              {currentView === 'settings' && (
                <Settings settings={settings} setSettings={setSettings} />
              )}
              {currentView === 'twin' && (
                <DigitalTwin />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <AnimatePresence>
        {isImportModalOpen && (
          <ImportModal 
            onClose={() => setIsImportModalOpen(false)} 
            onImport={(data) => {
              setReadingData(data);
              setCurrentView('reading');
              setReadingMode('original');
              setIsImportModalOpen(false);
            }}
          />
        )}
      </AnimatePresence>
      
      <AnimatePresence>
        {isUpgradeModalOpen && (
          <UpgradeModal onClose={() => setIsUpgradeModalOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
