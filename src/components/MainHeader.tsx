import { Bell, User } from 'lucide-react';

export function MainHeader() {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-8 shrink-0">
      <div>
        <h1 className="text-xl font-semibold text-slate-800">Aero-Design Intelligence Suite</h1>
        <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Aerospace Design Automation & Validation System</p>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>
        <div className="flex items-center gap-3 border-l border-slate-100 pl-4">
          <div className="text-right">
            <div className="text-xs font-bold text-slate-900">Senior Eng. Park</div>
            <div className="text-[10px] text-slate-500 font-medium uppercase">Design Team B</div>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
            <User className="w-4 h-4" />
          </div>
        </div>
      </div>
    </header>
  );
}
