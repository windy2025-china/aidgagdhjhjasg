import React from 'react';
import { Wand2 } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="border-b border-dark-700 bg-dark-900/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-r from-brand-400 to-blue-500 p-2 rounded-lg">
            <Wand2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              ArtFlow
            </h1>
            <p className="text-xs text-slate-500 hidden sm:block">AI 艺术风格迁移</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
           <span className="text-xs font-mono text-brand-400 bg-brand-950/50 px-2 py-1 rounded border border-brand-900">
             由 Gemini 2.5 驱动
           </span>
        </div>
      </div>
    </header>
  );
};

export default Header;