import React from 'react';
import { STYLES } from '../constants';
import { ArtStyle } from '../types';

interface StyleSelectorProps {
  selectedStyle: ArtStyle;
  onSelect: (style: ArtStyle) => void;
  disabled?: boolean;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelect, disabled }) => {
  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="bg-brand-500 w-1 h-6 rounded-full inline-block"></span>
        选择风格
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {STYLES.map((style) => {
            const isSelected = selectedStyle === style.id;
            return (
              <button
                key={style.id}
                onClick={() => onSelect(style.id)}
                disabled={disabled}
                className={`
                  relative group flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-300
                  ${isSelected 
                    ? 'border-brand-500 bg-brand-500/10 shadow-[0_0_15px_rgba(20,184,166,0.3)]' 
                    : 'border-dark-700 bg-dark-800 hover:border-dark-500 hover:bg-dark-700'}
                  ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                <div className={`
                    w-12 h-12 rounded-full mb-3 flex items-center justify-center text-white
                    bg-gradient-to-br ${style.previewColor}
                    shadow-lg
                `}>
                    {style.icon}
                </div>
                <span className={`text-sm font-medium ${isSelected ? 'text-brand-300' : 'text-slate-300'}`}>
                  {style.name}
                </span>
                
                {/* Tooltipish description on hover (optional, kept simple for mobile) */}
                <div className="absolute inset-0 rounded-xl border-2 border-brand-500 opacity-0 scale-95 transition-all duration-200 pointer-events-none group-hover:opacity-100 group-hover:scale-100" />
              </button>
            );
        })}
      </div>
    </div>
  );
};

export default StyleSelector;