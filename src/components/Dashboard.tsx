import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, TrendingDown, ShieldCheck, Database, FileSearch, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import blueprintImage from '../assets/images/aerospace_engine_blueprint_1784250383899.jpg';

export function Dashboard() {
  const stats = [
    { name: 'BOM PROCESSING TIME', value: '10m', detail: '↓ 95%', icon: TrendingDown, color: 'text-blue-500', barColor: 'bg-blue-500', progress: 95 },
    { name: 'VALIDATION ACCURACY', value: '100%', detail: 'Target Reached', icon: ShieldCheck, color: 'text-green-500', barColor: 'bg-green-500', progress: 100 },
    { name: 'PARTS STANDARDIZED', value: '1,429', detail: 'This month', icon: Database, color: 'text-slate-400', barColor: 'bg-slate-400', progress: 66 },
    { name: 'HUMAN ERROR CAUGHT', value: '42', detail: '+5 vs Last Week', icon: AlertCircle, color: 'text-orange-500', barColor: 'bg-orange-400', progress: 25 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="relative overflow-hidden rounded-2xl bg-slate-900 p-8 lg:p-12 shadow-xl shadow-slate-200">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img 
            src={blueprintImage} 
            alt="Engine Blueprint" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest">
            System Status: Active
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-white tracking-tight max-w-2xl">
            Aero-Design Intelligence <span className="text-blue-400">Suite</span>
          </h1>
          <p className="text-slate-400 max-w-xl text-base leading-relaxed">
            Enterprise-grade automation for CATIA workflows. Ensuring 100% data integrity across the design lifecycle.
          </p>
          <div className="flex gap-4 mt-2">
            <button className="px-6 py-2 bg-blue-500 hover:bg-blue-400 text-white rounded-lg text-sm font-bold transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2">
              Start New Audit <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-5 theme-card"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{stat.name}</div>
              <stat.icon className={cn("w-4 h-4", stat.color)} />
            </div>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-bold text-slate-900">{stat.value}</span>
              <span className={cn("text-[10px] font-bold mb-1", stat.color === 'text-slate-400' ? 'text-slate-500' : stat.color)}>
                {stat.detail}
              </span>
            </div>
            <div className="mt-4 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${stat.progress}%` }}
                transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                className={cn("h-full", stat.barColor)} 
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 theme-card">
          <div className="theme-card-header">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
              <FileSearch className="w-4 h-4 text-blue-500" />
              Recent Operations
            </h3>
            <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-bold">LAST 24 HOURS</span>
          </div>
          <div className="divide-y divide-slate-100">
            {[
              { op: 'BOM Extraction', target: 'GTX-9000-ASSY', status: 'Completed', time: '12 mins ago' },
              { op: 'Drawing Audit', target: 'D-3342-NOZZLE', status: 'Warning', time: '45 mins ago' },
              { op: 'Part Generation', target: 'FASTENER-M8-L20', status: 'Completed', time: '2 hours ago' },
              { op: 'BOM Extraction', target: 'LP-TURBINE-V2', status: 'Completed', time: '5 hours ago' },
            ].map((row, i) => (
              <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-8 h-8 rounded flex items-center justify-center",
                    row.status === 'Completed' ? "bg-green-50" : "bg-orange-50"
                  )}>
                    {row.status === 'Completed' ? <CheckCircle2 className="w-4 h-4 text-green-600" /> : <AlertCircle className="w-4 h-4 text-orange-600" />}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-900">{row.target}</span>
                    <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{row.op}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={cn(
                    "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                    row.status === 'Completed' ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                  )}>
                    {row.status}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold">{row.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="theme-card flex-1">
            <div className="theme-card-header">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">System Alerts</h3>
            </div>
            <div className="p-5 space-y-4">
              {[
                { type: 'Critical', color: 'bg-red-400', msg: 'ERP Connection Latency detected in Asia-East node.' },
                { type: 'Info', color: 'bg-blue-400', msg: 'CATIA Rule Engine updated to v2.4.1.' },
                { type: 'Warning', color: 'bg-orange-400', msg: 'BOM Integrity check found 2 mismatches.' },
              ].map((alert, i) => (
                <div key={i} className="flex gap-3">
                  <div className={cn("w-1 shrink-0 rounded-full", alert.color)}></div>
                  <div>
                    <div className={cn("text-[10px] font-bold uppercase mb-0.5", alert.type === 'Critical' ? 'text-red-600' : alert.type === 'Warning' ? 'text-orange-600' : 'text-blue-600')}>
                      {alert.type}
                    </div>
                    <div className="text-xs text-slate-600 leading-snug">{alert.msg}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl p-6 text-white shadow-lg">
            <h3 className="text-xs font-bold mb-4 flex items-center gap-2 text-slate-400 uppercase tracking-widest">
              Quick Resources
            </h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors flex items-center justify-between group">
                <span className="text-xs font-bold">Standard Part Library</span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full text-left p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors flex items-center justify-between group">
                <span className="text-xs font-bold">Engineering Guidelines</span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
