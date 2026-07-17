import { useState } from 'react';
import { motion } from 'motion/react';
import { FileUp, Download, AlertTriangle, CheckCircle2, History, Trash2, Layers } from 'lucide-react';
import { BOMItem } from '../types';
import { cn } from '../lib/utils';

export function BOMConverter() {
  const [isUploading, setIsUploading] = useState(false);
  const [bomData, setBomData] = useState<BOMItem[]>([]);
  const [dragActive, setDragActive] = useState(false);

  const handleUpload = async () => {
    setIsUploading(true);
    const response = await fetch('/api/bom/extract', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: 'assembly.catproduct' })
    });
    const result = await response.json();
    setBomData(result.data);
    setIsUploading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Smart BOM Converter</h2>
          <p className="text-slate-500 text-sm font-medium">Convert CATIA Assembly structures to ERP-ready BOM formats.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 text-slate-600 rounded-lg text-sm font-bold transition-colors border border-slate-200 shadow-sm">
            <History className="w-4 h-4" />
            History
          </button>
          <button 
            disabled={bomData.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg text-sm font-bold transition-colors shadow-lg shadow-blue-500/20"
          >
            <Download className="w-4 h-4" />
            Export ERP Excel
          </button>
        </div>
      </div>

      {bomData.length === 0 ? (
        <div 
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => { e.preventDefault(); setDragActive(false); handleUpload(); }}
          className={cn(
            "border-2 border-dashed rounded-2xl p-16 flex flex-col items-center justify-center gap-4 transition-all duration-200",
            dragActive ? "border-blue-500 bg-blue-50" : "border-slate-200 bg-white hover:border-blue-300 shadow-sm"
          )}
        >
          <div className="p-5 bg-blue-50 rounded-full">
            <FileUp className={cn("w-10 h-10 transition-colors", dragActive ? "text-blue-600" : "text-blue-500")} />
          </div>
          <div className="text-center">
            <p className="text-slate-900 font-bold text-lg">Drag & Drop CATIA Product Tree</p>
            <p className="text-slate-400 text-xs mt-1 uppercase font-bold tracking-widest">Supports .CATProduct, .CATPart, .xlsx</p>
          </div>
          <button 
            onClick={handleUpload}
            className="mt-4 px-8 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-bold shadow-lg shadow-slate-900/10 transition-all active:scale-95"
          >
            {isUploading ? "Analyzing Data Structure..." : "Select CATIA Source"}
          </button>
        </div>
      ) : (
        <div className="theme-card">
          <div className="theme-card-header">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Extracted Items: {bomData.length}</span>
              <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold uppercase tracking-wider">CATIA V5R2023 READY</span>
            </div>
            <button onClick={() => setBomData([])} className="text-slate-400 hover:text-red-500 transition-colors">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 text-[10px] font-bold uppercase tracking-wider bg-slate-50/30">
                  <th className="p-4">Part Number</th>
                  <th className="p-4">Description</th>
                  <th className="p-4 text-center">Qty</th>
                  <th className="p-4">Material</th>
                  <th className="p-4">Weight (kg)</th>
                  <th className="p-4 text-right">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {bomData.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 text-xs font-mono font-bold text-blue-600">{item.partNumber}</td>
                    <td className="p-4 text-xs font-semibold text-slate-700">{item.description}</td>
                    <td className="p-4 text-xs text-slate-900 text-center font-bold">{item.quantity}</td>
                    <td className="p-4 text-xs text-slate-500 font-medium">{item.material}</td>
                    <td className="p-4 text-xs text-slate-500 font-medium">{item.weight}</td>
                    <td className="p-4 text-right">
                      <span className={cn(
                        "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
                        item.category === 'Standard' ? "bg-slate-100 text-slate-500" :
                        item.category === 'Assembly' ? "bg-blue-50 text-blue-600" :
                        "bg-purple-50 text-purple-600"
                      )}>
                        {item.category}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {bomData.length > 0 && (
        <div className="p-5 bg-orange-50 border border-orange-100 rounded-xl flex items-start gap-4">
          <AlertTriangle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-xs font-bold text-orange-700 uppercase tracking-widest">Integrity Warning (Level: Critical)</p>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              Discrepancy found: <span className="text-slate-900 font-bold">Fuel Nozzle (ADIS-PT-102)</span> quantity on drawing is 16, 
              but 3D model contains 15 instances. Manual verification required for ERP upload.
            </p>
          </div>
        </div>
      )}
    </motion.div>
  );
}
