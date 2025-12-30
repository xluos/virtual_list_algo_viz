import React from 'react';
import { Settings, Layers, Hash, Maximize } from 'lucide-react';

interface ControlPanelProps {
  itemHeight: number;
  setItemHeight: (v: number) => void;
  totalItems: number;
  setTotalItems: (v: number) => void;
  buffer: number;
  setBuffer: (v: number) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  itemHeight,
  setItemHeight,
  totalItems,
  setTotalItems,
  buffer,
  setBuffer
}) => {
  return (
    <div className="bg-slate-900 border-b border-slate-800 p-4 flex flex-wrap gap-6 items-center shadow-md z-20 relative">
      <div className="flex items-center gap-2 text-indigo-400 font-bold text-lg mr-4">
        <Settings className="w-5 h-5" />
        <span>Configuration</span>
      </div>

      <div className="flex flex-col gap-1 min-w-[150px]">
        <label className="text-xs text-slate-400 flex items-center gap-1">
          <Maximize className="w-3 h-3" /> Item Height (px)
        </label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min="30"
            max="100"
            value={itemHeight}
            onChange={(e) => setItemHeight(Number(e.target.value))}
            className="w-24 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <span className="text-sm font-mono text-slate-200">{itemHeight}px</span>
        </div>
      </div>

      <div className="flex flex-col gap-1 min-w-[150px]">
        <label className="text-xs text-slate-400 flex items-center gap-1">
          <Hash className="w-3 h-3" /> Total Items
        </label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min="100"
            max="10000"
            step="100"
            value={totalItems}
            onChange={(e) => setTotalItems(Number(e.target.value))}
            className="w-24 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <span className="text-sm font-mono text-slate-200">{totalItems}</span>
        </div>
      </div>

      <div className="flex flex-col gap-1 min-w-[150px]">
        <label className="text-xs text-slate-400 flex items-center gap-1">
          <Layers className="w-3 h-3" /> Buffer Size
        </label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min="0"
            max="10"
            value={buffer}
            onChange={(e) => setBuffer(Number(e.target.value))}
            className="w-24 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <span className="text-sm font-mono text-slate-200">{buffer} items</span>
        </div>
      </div>
    </div>
  );
};
