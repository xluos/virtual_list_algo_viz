import React, { useState } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { VirtualListDemo } from './components/VirtualListDemo';
import { Visualizer } from './components/Visualizer';
import { VirtualListState } from './types';
import { Code, Github } from 'lucide-react';

const App: React.FC = () => {
  // Application State for Controls
  const [itemHeight, setItemHeight] = useState(50);
  const [totalItems, setTotalItems] = useState(1000);
  const [buffer, setBuffer] = useState(2);

  // State lifted up from the VirtualList implementation
  const [listState, setListState] = useState<VirtualListState>({
    scrollTop: 0,
    containerHeight: 500,
    itemHeight: 50,
    totalItems: 1000,
    buffer: 2,
    startIndex: 0,
    endIndex: 10,
    visibleCount: 10,
    totalHeight: 50000,
    renderedNodeCount: 14
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 py-3 px-6 flex justify-between items-center z-30">
        <div className="flex items-center gap-3">
            <div className="bg-indigo-500 p-2 rounded-lg">
                <Code className="w-5 h-5 text-white" />
            </div>
            <div>
                <h1 className="font-bold text-lg tracking-tight text-white">Virtual Scroll Engine</h1>
                <p className="text-xs text-slate-400">Interactive Algorithm Visualization</p>
            </div>
        </div>
        <div className="flex gap-4">
             <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
             </a>
        </div>
      </header>

      {/* Controls */}
      <ControlPanel 
        itemHeight={itemHeight} 
        setItemHeight={setItemHeight}
        totalItems={totalItems}
        setTotalItems={setTotalItems}
        buffer={buffer}
        setBuffer={setBuffer}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left: The Real List (User View) */}
        <div className="flex-shrink-0 border-b lg:border-b-0 lg:border-r border-slate-800 bg-slate-900/30 flex justify-center">
            <VirtualListDemo 
                itemHeight={itemHeight}
                totalItems={totalItems}
                buffer={buffer}
                onStateChange={setListState}
            />
        </div>

        {/* Right: The Schematic Visualizer (Recycling Visualization) */}
        <Visualizer state={listState} />
        
      </main>
    </div>
  );
};

export default App;