import { ViewState } from '../App';

interface SidebarProps {
  currentView: ViewState;
  setCurrentView: (view: ViewState) => void;
  onOpenUpgrade: () => void;
}

export default function Sidebar({ currentView, setCurrentView, onOpenUpgrade }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', icon: 'insights', label: 'Insights' },
    { id: 'twin', icon: 'psychology', label: 'Digital Twin' },
    { id: 'library', icon: 'library_books', label: 'Library' },
    { id: 'reading', icon: 'auto_stories', label: 'Active Reading' },
    { id: 'settings', icon: 'account_circle', label: 'Profile & Settings' },
  ] as const;

  return (
    <aside className="w-64 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col justify-between p-6 z-20">
      <div className="space-y-8">
        <div className="flex items-center gap-3 px-2 cursor-pointer" onClick={() => setCurrentView('dashboard')}>
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-2xl">neurology</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-primary">NeuroLibrary</h1>
        </div>
        
        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = currentView === item.id || (item.id === 'library' && currentView === 'dashboard');
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id === 'library' ? 'dashboard' : item.id as ViewState)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? 'bg-primary/10 text-primary font-semibold'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className={`material-symbols-outlined ${isActive ? 'font-fill' : ''}`}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-4">
        <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
          <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Storage</p>
          <div className="w-full bg-primary/10 h-1.5 rounded-full mb-2">
            <div className="bg-primary h-1.5 rounded-full w-3/4"></div>
          </div>
          <p className="text-xs text-slate-500">1.2GB of 2GB used</p>
        </div>
        <button 
          onClick={onOpenUpgrade}
          className="w-full bg-primary text-white py-3 rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          Upgrade Plan
        </button>
      </div>
    </aside>
  );
}
