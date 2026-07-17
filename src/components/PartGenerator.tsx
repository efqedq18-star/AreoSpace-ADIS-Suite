import { useState } from 'react';
import { motion } from 'motion/react';
import { Box, Database, Copy, CheckCircle2, ChevronRight, Settings2, Package } from 'lucide-react';
import { StandardPartParams } from '../types';
import { cn } from '../lib/utils';

export function PartGenerator() {
  const [params, setParams] = useState<StandardPartParams>({
    type: 'Fastener',
    size: 'M8',
    material: 'Inconel 718',
    spec: 'NAS1149',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedId, setGeneratedId] = useState<string | null>(null);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedId(`ADIS-STD-${params.type.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Standard Part Generator</h2>
        <p className="text-slate-500 text-sm font-medium">Automate 3D modeling and metadata generation for aerospace standard parts.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="theme-card p-6 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <Settings2 className="w-5 h-5 text-blue-500" />
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest">Parameter Configuration</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Part Type</label>
              <div className="grid grid-cols-3 gap-2">
                {['Fastener', 'Bearing', 'Bracket'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setParams({ ...params, type: type as any })}
                    className={cn(
                      "py-2 px-4 rounded-lg text-xs font-bold transition-all border",
                      params.type === type 
                        ? "bg-slate-900 border-slate-900 text-white shadow-md" 
                        : "bg-white border-slate-200 text-slate-400 hover:border-slate-300 hover:text-slate-600"
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Size / Pitch</label>
                <select 
                  value={params.size}
                  onChange={(e) => setParams({ ...params, size: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs font-bold text-slate-700 outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option>M4 x 0.7</option>
                  <option>M6 x 1.0</option>
                  <option>M8 x 1.25</option>
                  <option>M10 x 1.5</option>
                  <option>M12 x 1.75</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Standard Spec</label>
                <select 
                  value={params.spec}
                  onChange={(e) => setParams({ ...params, spec: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs font-bold text-slate-700 outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option>NAS1149</option>
                  <option>AN960</option>
                  <option>MS21042</option>
                  <option>NAS1351</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Material Specification</label>
              <select 
                value={params.material}
                onChange={(e) => setParams({ ...params, material: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs font-bold text-slate-700 outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option>Inconel 718 (AMS 5662)</option>
                <option>Titanium Gr5 (AMS 4928)</option>
                <option>Stainless Steel 304 (AMS 5513)</option>
                <option>Alloy Steel 4340 (AMS 6415)</option>
              </select>
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98]"
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Executing VBScript...
              </>
            ) : (
              <>
                <Database className="w-5 h-5" />
                INJECT INTO CATIA
              </>
            )}
          </button>
        </div>

        <div className="space-y-4">
          <div className="theme-card p-6 h-full flex flex-col items-center justify-center relative overflow-hidden bg-slate-50/50">
            {isGenerating && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-white/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center"
              >
                <div className="relative">
                  <div className="w-24 h-24 border-4 border-blue-500/10 rounded-xl border-t-blue-500 animate-spin" />
                  <Package className="w-8 h-8 text-blue-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce" />
                </div>
                <p className="mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Connecting to CATIA Instance...</p>
              </motion.div>
            )}

            {!generatedId ? (
              <div className="text-center space-y-4 opacity-30">
                <Box className="w-16 h-16 text-slate-300 mx-auto" />
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">3D Preview Standby</p>
              </div>
            ) : (
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full space-y-6"
              >
                <div className="w-48 h-48 bg-white rounded-2xl mx-auto flex items-center justify-center border border-slate-100 shadow-inner relative group">
                  <Box className="w-24 h-24 text-blue-500 drop-shadow-xl" />
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Standard ID</span>
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-mono font-bold text-slate-900">{generatedId}</span>
                      <button className="p-1.5 hover:bg-slate-50 rounded transition-colors text-slate-300 hover:text-slate-500">
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: '3D Mesh', value: 'VALID' },
                      { label: 'Metadata', value: 'MAPPED' },
                      { label: 'Mass Prop', value: '0.042kg' },
                      { label: 'ERP Sync', value: 'READY' },
                    ].map((m) => (
                      <div key={m.label} className="p-2 bg-white rounded-lg border border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] text-slate-400 font-bold uppercase">{m.label}</span>
                        <span className="text-[10px] text-slate-900 font-bold">{m.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button className="w-full flex items-center justify-center gap-2 py-2 text-slate-400 hover:text-blue-600 transition-colors text-[10px] font-bold uppercase tracking-widest group">
                  Open in Engineering Library
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
