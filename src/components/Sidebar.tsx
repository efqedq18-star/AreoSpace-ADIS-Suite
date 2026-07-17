import { Rocket, FileText, CheckCircle2, Cog, LayoutDashboard } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'bom', name: 'Smart BOM Converter', icon: FileText },
    { id: 'validator', name: 'Drawing Validator', icon: CheckCircle2 },
    { id: 'generator', name: 'Standard Part Gen', icon: Cog },
  ];

  return (
    <aside className="w-64 bg-slate-900 flex flex-col h-full shrink-0">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center font-bold text-white">
          <Rocket className="w-5 h-5" />
        </div>
        <span className="text-white font-semibold tracking-tight text-lg">ADIS Suite</span>
      </div>
      
      <nav className="flex-1 py-6 space-y-1">
        <div className="px-6 text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-4">Core Modules</div>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "w-full flex items-center gap-3 px-6 py-3 text-sm font-medium transition-all duration-200",
              activeTab === tab.id
                ? "bg-blue-500/10 text-blue-400 border-r-2 border-blue-500"
                : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            )}
          >
            <tab.icon className="w-5 h-5" />
            {tab.name}
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-lg p-3">
          <div className="text-[10px] text-slate-500 font-bold mb-1 uppercase tracking-wider">ERP CONNECTION</div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-white font-medium">Hanwha SAP-01</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
