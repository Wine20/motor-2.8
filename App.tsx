import React, { useState } from 'react';
import { Scissors, Sliders, Wand2, Box, Mic2, AudioWaveform, Home, Wrench, CreditCard } from 'lucide-react';
import StemSplitter from './components/StemSplitter';
import MasteringConsole from './components/MasteringConsole';
import InstrumentalGenerator from './components/InstrumentalGenerator';
import EffectsRack from './components/EffectsRack';
import AudioRepair from './components/AudioRepair';
import HomeLanding from './components/HomeLanding';
import PricingPlans from './components/PricingPlans';
import ProjectsLibrary from './components/ProjectsLibrary';
import { AppView, Project } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [loadedProject, setLoadedProject] = useState<Project | null>(null);

  const handleLoadProject = (project: Project) => {
    setLoadedProject(project);
    switch (project.type) {
      case 'MASTERING':
        setCurrentView(AppView.MASTERING);
        break;
      case 'STEMS':
        setCurrentView(AppView.STEM_SPLITTER);
        break;
      case 'EFFECTS':
        setCurrentView(AppView.EFFECTS);
        break;
      case 'GENERATOR':
        setCurrentView(AppView.GENERATOR);
        break;
      default:
        setCurrentView(AppView.HOME);
    }
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.HOME:
        return <HomeLanding onNavigate={setCurrentView} />;
      case AppView.STEM_SPLITTER:
        return <StemSplitter initialProject={loadedProject?.type === 'STEMS' ? loadedProject : undefined} />;
      case AppView.MASTERING:
        return <MasteringConsole initialProject={loadedProject?.type === 'MASTERING' ? loadedProject : undefined} />;
      case AppView.GENERATOR:
        return <InstrumentalGenerator />;
      case AppView.EFFECTS:
        return <EffectsRack initialProject={loadedProject?.type === 'EFFECTS' ? loadedProject : undefined} />;
      case AppView.REPAIR:
        return <AudioRepair />;
      case AppView.PLANS:
        return <PricingPlans />;
      case AppView.PROJECTS:
        return <ProjectsLibrary onLoadProject={handleLoadProject} />;
      default:
        return <HomeLanding onNavigate={setCurrentView} />;
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: AppView; icon: any; label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setLoadedProject(null); // Clear loaded project when navigating manually to avoid confusion
      }}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all w-full text-left ${
        currentView === view
          ? 'bg-amber-950/40 text-white shadow-lg border-l-4 border-amber-500'
          : 'text-slate-400 hover:bg-slate-900 hover:text-amber-400'
      }`}
    >
      <Icon className={`w-5 h-5 ${currentView === view ? 'text-amber-500' : ''}`} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex overflow-hidden font-sans">
      
      {/* Sidebar - Only visible if not on Home */}
      {currentView !== AppView.HOME && (
        <aside className="w-64 bg-slate-950 border-r border-slate-900 flex-col hidden md:flex animate-in slide-in-from-left duration-300">
          <div className="p-6 border-b border-slate-900/50">
            <div 
              className="flex items-center gap-2 text-white font-bold text-xl tracking-tight cursor-pointer"
              onClick={() => setCurrentView(AppView.HOME)}
            >
               <div className="w-8 h-8 bg-gradient-to-tr from-amber-500 to-orange-600 rounded flex items-center justify-center shadow-lg shadow-orange-500/20">
                  <Mic2 className="w-5 h-5 text-white" />
               </div>
               <div>
                 <span className="text-amber-500">Gold</span>Engine
                 <span className="block text-[10px] font-normal text-slate-500 tracking-widest uppercase -mt-1">Sky Edition</span>
               </div>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 mb-2 mt-4">Main</div>
            <NavItem view={AppView.HOME} icon={Home} label="Studio Hub" />
            <NavItem view={AppView.PLANS} icon={CreditCard} label="Planos & Preços" />
            
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 mb-2 mt-4">Core Tools</div>
            <NavItem view={AppView.MASTERING} icon={Sliders} label="Mastering Console" />
            <NavItem view={AppView.REPAIR} icon={Wrench} label="Audio Repair" />
            <NavItem view={AppView.GENERATOR} icon={Wand2} label="Beat Generator" />
            
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 mb-2 mt-4">Utilities</div>
            <NavItem view={AppView.STEM_SPLITTER} icon={Scissors} label="Stem Splitter" />
            <NavItem view={AppView.EFFECTS} icon={AudioWaveform} label="Effects Rack" />
            
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 mb-2 mt-8">Library</div>
            <button 
              onClick={() => setCurrentView(AppView.PROJECTS)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all w-full text-left ${
                currentView === AppView.PROJECTS
                  ? 'bg-amber-950/40 text-white shadow-lg border-l-4 border-amber-500'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <Box className={`w-5 h-5 ${currentView === AppView.PROJECTS ? 'text-amber-500' : ''}`} />
              <span className="font-medium">My Projects</span>
            </button>
          </nav>

          <div className="p-4 border-t border-slate-900/50">
            <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-400">Tokens</span>
                <span className="text-xs text-amber-500 font-bold">120 / 500</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-amber-500 to-orange-500 h-full w-[24%]"></div>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <main className={`flex-1 overflow-y-auto relative bg-grid-slate-900/[0.04] ${currentView === AppView.HOME ? 'p-0' : ''}`}>
        
        {/* Mobile Header (Hidden on Home) */}
        {currentView !== AppView.HOME && (
          <header className="md:hidden flex items-center justify-between p-4 border-b border-slate-900 bg-slate-950">
            <div className="font-bold text-white flex items-center gap-2" onClick={() => setCurrentView(AppView.HOME)}>
               <div className="w-6 h-6 bg-gradient-to-tr from-amber-500 to-orange-600 rounded flex items-center justify-center">
                 <Mic2 className="w-4 h-4 text-white" />
               </div>
               Gold Engine
            </div>
            <select 
              className="bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-lg p-2"
              value={currentView}
              onChange={(e) => setCurrentView(e.target.value as AppView)}
            >
              <option value={AppView.HOME}>Hub</option>
              <option value={AppView.PROJECTS}>Projects</option>
              <option value={AppView.PLANS}>Planos</option>
              <option value={AppView.MASTERING}>Mastering</option>
              <option value={AppView.REPAIR}>Repair</option>
              <option value={AppView.GENERATOR}>Generator</option>
              <option value={AppView.STEM_SPLITTER}>Splitter</option>
              <option value={AppView.EFFECTS}>Effects</option>
            </select>
          </header>
        )}

        <div className={currentView === AppView.HOME ? "w-full h-full" : "p-6 md:p-12 max-w-7xl mx-auto"}>
          {renderView()}
        </div>
        
        {/* Footer info (only on app view) */}
        {currentView !== AppView.HOME && (
          <div className="absolute bottom-4 right-6 text-xs text-slate-700 pointer-events-none">
            Gold Engine Sky v2.1 • Latency: 12ms
          </div>
        )}
      </main>
    </div>
  );
};

export default App;