import React, { useState, useRef, useEffect, useMemo } from 'react';
import { VirtualListState } from '../types';

interface VirtualListDemoProps {
  itemHeight: number;
  totalItems: number;
  buffer: number;
  onStateChange: (state: VirtualListState) => void;
}

export const VirtualListDemo: React.FC<VirtualListDemoProps> = ({
  itemHeight,
  totalItems,
  buffer,
  onStateChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const containerHeight = 500; // Fixed for the demo

  // --- The Core Virtual List Logic ---
  
  // 1. Calculate total scrollable height
  const totalHeight = totalItems * itemHeight;

  // 2. Calculate start/end indices based on scroll position
  const startIndex = Math.floor(scrollTop / itemHeight);
  // How many fit in the screen?
  const visibleNodeCount = Math.ceil(containerHeight / itemHeight);
  
  // 3. Determine the range to render (Start - Buffer) to (End + Buffer)
  const renderStartIndex = Math.max(0, startIndex - buffer);
  const renderEndIndex = Math.min(
    totalItems,
    startIndex + visibleNodeCount + buffer
  );

  // 4. Generate the visible items
  const visibleItems = useMemo(() => {
    const items = [];
    for (let i = renderStartIndex; i < renderEndIndex; i++) {
      items.push({
        index: i,
        offsetTop: i * itemHeight, // Absolute position calculation
      });
    }
    return items;
  }, [renderStartIndex, renderEndIndex, itemHeight]);

  // --- End Logic ---

  // Report state to parent for visualization/AI
  useEffect(() => {
    onStateChange({
      scrollTop,
      containerHeight,
      itemHeight,
      totalItems,
      buffer,
      startIndex: renderStartIndex,
      endIndex: renderEndIndex,
      visibleCount: visibleNodeCount,
      totalHeight,
      renderedNodeCount: visibleItems.length
    });
  }, [scrollTop, containerHeight, itemHeight, totalItems, buffer, renderStartIndex, renderEndIndex, visibleNodeCount, totalHeight, visibleItems.length, onStateChange]);


  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  return (
    <div className="flex flex-col items-center bg-slate-900 border-r border-slate-800 h-full w-full max-w-md relative">
       <div className="absolute top-4 left-4 text-xs font-mono text-slate-500 z-10 pointer-events-none">
            USER VIEW (Real Implementation)
        </div>
      <div 
        ref={containerRef}
        className="w-full h-[500px] overflow-y-auto relative bg-slate-950 border-y border-slate-800 mt-12"
        onScroll={handleScroll}
      >
        {/* 
           This 'phantom' div sets the scroll height so the browser scrollbar 
           works correctly, mimicking a list with 1000s of items.
        */}
        <div style={{ height: totalHeight, position: 'relative' }}>
          
          {visibleItems.map((item) => (
            <div
              key={item.index}
              className="absolute left-0 right-0 w-full border-b border-slate-800 box-border px-4 flex items-center justify-between hover:bg-indigo-500/10 transition-colors"
              style={{
                height: itemHeight,
                top: item.offsetTop, // Absolute positioning is key for this implementation technique
              }}
            >
              <span className="font-mono text-slate-400">Item #{item.index}</span>
              <span className="text-xs text-slate-600 font-mono">Top: {item.offsetTop}px</span>
            </div>
          ))}

        </div>
      </div>
      
      <div className="p-4 w-full text-center">
        <p className="text-xs text-slate-400">
           Container Height: {containerHeight}px
        </p>
      </div>
    </div>
  );
};
