import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, AlertCircle, CheckCircle, ShieldAlert, Scan, FileSearch } from 'lucide-react';
import { DrawingError } from '../types';
import { cn } from '../lib/utils';

export function DrawingValidator() {
  const [isValidating, setIsValidating] = useState(false);
  const [errors, setErrors] = useState<DrawingError[]>([]);

  const startValidation = async () => {
    setIsValidating(true);
    try {
      const response = await fetch('/api/validation/drawing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ metadata: { drawingNo: 'ADIS-DRW-2024-001', sheet: 1, engineModel: 'ADIS-X1' } })
      });
      const result = await response.json();
      setErrors(result.data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Drawing Audit Engine</h2>
          <p className="text-slate-500 text-sm font-medium">Rule-based automated verification of aerospace engineering drawings.</p>
        </div>
        <button 
          onClick={startValidation}
          disabled={isValidating}
          className="flex items-center gap-2 px-6 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white rounded-lg text-sm font-bold transition-all shadow-lg shadow-slate-900/10 active:scale-95"
        >
          {isValidating ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Scanning Elements...
            </>
          ) : (
            <>
              <Scan className="w-4 h-4" />
              Start Audit
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <div className="theme-card">
            <div className="theme-card-header">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Audit Ruleset</h3>
            </div>
            <div className="p-4 space-y-3">
              {[
                { name: 'ASME Y14.5 Compliance', active: true },
                { name: 'Dimension Redundancy', active: true },
                { name: 'Title Block Integrity', active: true },
                { name: 'Annotation Spellcheck', active: true },
                { name: 'Line Weight Standard', active: true },
                { name: 'Tolerance Integrity', active: false },
              ].map((rule) => (
                <div key={rule.name} className="flex items-center justify-between group cursor-pointer">
                  <span className={cn("text-xs font-semibold transition-colors", rule.active ? "text-slate-700" : "text-slate-300")}>{rule.name}</span>
                  <div className={cn("w-2 h-2 rounded-full", rule.active ? "bg-blue-500" : "bg-slate-200")} />
                </div>
              ))}
            </div>
            <div className="p-4 pt-0">
              <button className="w-full py-2 text-[10px] font-bold text-slate-500 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors uppercase tracking-widest">
                Configure Rules
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-4">
          {errors.length === 0 ? (
            <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-16 flex flex-col items-center justify-center gap-4 text-center shadow-sm">
              <div className="p-5 bg-slate-50 rounded-full">
                <FileSearch className="w-10 h-10 text-slate-300" />
              </div>
              <div>
                <p className="text-slate-900 font-bold text-lg">Ready for Inspection</p>
                <p className="text-slate-400 text-xs mt-1 uppercase font-bold tracking-widest max-w-sm mx-auto leading-relaxed">
                  Click 'Start Audit' to perform a multi-layer scan of the active drawing metadata against sA-001 guidelines.
                </p>
              </div>
            </div>
          ) : (
            <div className="theme-card border-none bg-transparent shadow-none space-y-3">
              <div className="theme-card-header bg-slate-50 border border-slate-200 rounded-t-xl">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">DRAWING AUDIT LOG</h3>
              </div>
              <div className="space-y-3 bg-white border border-slate-200 rounded-b-xl p-5 border-t-0 shadow-sm">
                {errors.map((error, i) => (
                  <motion.div
                    key={error.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={cn(
                      "p-4 bg-white border border-slate-100 rounded-xl flex gap-4 transition-all hover:border-slate-200 hover:shadow-sm",
                      error.severity === 'Critical' ? "border-l-4 border-l-red-500" : "border-l-4 border-l-orange-400"
                    )}
                  >
                    <div className={cn(
                      "p-2 rounded-lg shrink-0 h-fit",
                      error.severity === 'Critical' ? "bg-red-50 text-red-600" : "bg-orange-50 text-orange-600"
                    )}>
                      {error.severity === 'Critical' ? <ShieldAlert className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className={cn(
                          "text-[9px] font-bold uppercase tracking-widest",
                          error.severity === 'Critical' ? "text-red-500" : "text-orange-600"
                        )}>{error.type} ({error.severity})</span>
                        <span className="text-[10px] font-mono text-slate-300 font-bold">{error.id}</span>
                      </div>
                      <p className="text-sm text-slate-800 font-bold leading-tight">{error.message}</p>
                      {error.location && (
                        <p className="text-[10px] text-slate-400 font-mono font-bold uppercase mt-2 flex items-center gap-1.5">
                          <Search className="w-3 h-3 text-blue-500" />
                          Coordinate: <span className="text-slate-600">{error.location}</span>
                        </p>
                      )}
                    </div>
                    <button className="px-4 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded text-[10px] font-bold uppercase tracking-wider transition-colors shrink-0 h-fit self-center border border-slate-200 shadow-sm">
                      Resolve
                    </button>
                  </motion.div>
                ))}
                <div className="p-4 bg-green-50 border border-green-100 rounded-xl flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <p className="text-[11px] text-green-800 font-bold uppercase tracking-wider">
                    Audit Phase 1 Complete. 4 Issues Detected.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
