/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { MainHeader } from './components/MainHeader';
import { Dashboard } from './components/Dashboard';
import { BOMConverter } from './components/BOMConverter';
import { DrawingValidator } from './components/DrawingValidator';
import { PartGenerator } from './components/PartGenerator';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'bom':
        return <BOMConverter />;
      case 'validator':
        return <DrawingValidator />;
      case 'generator':
        return <PartGenerator />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="h-screen flex overflow-hidden bg-slate-50 font-sans text-slate-800">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <MainHeader />
        
        <div className="flex-1 overflow-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-7xl mx-auto"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="h-10 px-8 bg-white border-t flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" /> 
              System Online
            </span>
            <span>Server: Seoul-HQ-DataNode-4</span>
          </div>
          <div className="text-[10px] text-slate-400 font-medium">
            v2.4.1-stable • © Hanwha Aero-Design Intelligence
          </div>
        </footer>
      </main>
    </div>
  );
}
