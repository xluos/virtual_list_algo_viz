import React from 'react';
import { VirtualListState } from '../types';
import { ZoomIn, Globe, Recycle } from 'lucide-react';

interface VisualizerProps {
  state: VirtualListState;
}

// 定义一组持久的颜色，用于标识物理 DOM 槽位（池化节点）
const SLOT_COLORS = [
  '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', 
  '#ec4899', '#06b6d4', '#84cc16', '#f43f5e', '#6366f1',
  '#14b8a6', '#f97316', '#a855f7', '#0ea5e9', '#10b981'
];

export const Visualizer: React.FC<VisualizerProps> = ({ state }) => {
  const { 
    itemHeight, 
    scrollTop, 
    containerHeight, 
    startIndex, 
    endIndex, 
    totalHeight, 
    renderedNodeCount 
  } = state;
  
  // --- 全局视图计算 ---
  const GLOBAL_VIS_HEIGHT = 500;
  const globalScale = totalHeight > 0 ? GLOBAL_VIS_HEIGHT / totalHeight : 0;
  const globalViewportHeight = containerHeight * globalScale;
  const globalScrollTop = scrollTop * globalScale;
  const globalRenderedTop = startIndex * itemHeight * globalScale;
  const globalRenderedHeight = (endIndex - startIndex) * itemHeight * globalScale;

  // --- 局部视图计算 ---
  const localScale = 0.5;
  
  // 模拟物理 DOM 池
  const displayItems = [];
  for (let i = startIndex; i < endIndex; i++) {
    displayItems.push(i);
  }

  // 计算局部视图相对于视口中心的偏移
  const localOffsetBase = startIndex * itemHeight;

  return (
    <div className="flex-1 bg-slate-950 flex flex-col items-center justify-center p-4 overflow-hidden relative border-r border-slate-800">
      <div className="flex w-full h-full gap-8 items-center justify-center">
        
        {/* SECTION: 全局视图 (Global Overview) */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
            <Globe className="w-3 h-3" /> 宏观视野
          </div>
          <div className="relative w-12 bg-slate-900 rounded-full h-[500px] border border-slate-800 overflow-hidden shadow-inner">
            {/* 渲染区域指示 - 移除过渡以保证实时同步 */}
            <div 
              className="absolute left-0 right-0 bg-emerald-500/30 border-y border-emerald-400/30"
              style={{
                top: `${globalRenderedTop}px`,
                height: `${Math.max(4, globalRenderedHeight)}px`
              }}
            />
            {/* 视口指示 - 移除过渡以保证实时同步 */}
            <div 
              className="absolute left-0 right-0 border-y-2 border-indigo-500 bg-indigo-500/20 z-10 shadow-[0_0_15px_rgba(99,102,241,0.4)]"
              style={{
                top: `${globalScrollTop}px`,
                height: `${globalViewportHeight}px`
              }}
            />
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            {totalHeight.toLocaleString()}px
          </div>
        </div>

        {/* SECTION: 局部视图 (演示复用) */}
        <div className="flex flex-col items-center gap-4 flex-1 max-w-sm">
          <div className="flex items-center gap-2 text-indigo-400 text-[10px] font-bold uppercase tracking-widest">
            <Recycle className="w-3 h-3" /> DOM 节点复用 (Recycling)
          </div>
          <div className="relative w-full h-[500px] bg-slate-900/50 rounded-xl border border-slate-800 overflow-hidden shadow-2xl">
            
            {/* 移动容器：模拟列表随滚动条移动 - 移除过渡以保证实时同步 */}
            <div 
              className="absolute w-full"
              style={{ 
                top: `calc(50% - ${(scrollTop - localOffsetBase) * localScale}px - ${(containerHeight/2) * localScale}px)`,
                left: 0 
              }}
            >
              {displayItems.map(idx => {
                const slotIndex = idx % (renderedNodeCount || 10);
                const slotColor = SLOT_COLORS[slotIndex % SLOT_COLORS.length];
                const isVisible = (idx * itemHeight >= scrollTop - 5) && ((idx + 1) * itemHeight <= scrollTop + containerHeight + 5);
                
                return (
                  <div 
                    key={`slot-${slotIndex}`} 
                    // 核心修改：移除了 transition-all duration-300 等动画类，保证位置瞬时更新
                    className={`absolute left-4 right-4 rounded-md border flex flex-col justify-center px-3 ${
                      isVisible 
                        ? 'scale-100 z-20 shadow-lg' 
                        : 'scale-95 opacity-50 grayscale-[0.5]'
                    }`}
                    style={{
                      height: itemHeight * localScale - 4,
                      top: (idx - startIndex) * itemHeight * localScale,
                      borderColor: `${slotColor}99`,
                      backgroundColor: `${slotColor}20`,
                      boxShadow: isVisible ? `0 0 15px ${slotColor}30` : 'none'
                    }}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex flex-col">
                        <span className="text-[8px] font-bold uppercase tracking-tighter" style={{ color: slotColor }}>
                          DOM Slot #{slotIndex}
                        </span>
                        <span className="text-[11px] font-mono text-white leading-none mt-0.5">
                          Item #{idx}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-[8px] text-slate-500 font-mono">y: {idx * itemHeight}px</div>
                        {isVisible && (
                          <span className="text-[7px] bg-indigo-500/20 text-indigo-300 px-1 rounded">VISIBLE</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 静态视口叠加层 */}
            <div 
               className="absolute left-0 right-0 border-y-2 border-indigo-500/40 z-30 pointer-events-none flex items-start justify-end p-2"
               style={{
                 top: '50%',
                 height: containerHeight * localScale,
                 transform: 'translateY(-50%)',
                 background: 'linear-gradient(to bottom, rgba(99,102,241,0.05), transparent, rgba(99,102,241,0.05))'
               }}
            >
              <div className="bg-indigo-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded shadow-lg uppercase tracking-tighter">
                Viewport
              </div>
            </div>

            {/* 背景装饰线 */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-slate-800/30 -z-10" />
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
             DOM 元素总数: {renderedNodeCount}
          </div>
        </div>
      </div>

      {/* 复用原理解析卡片 */}
      <div className="mt-6 p-4 bg-slate-900/80 rounded-lg border border-slate-800 max-w-2xl w-full">
        <div className="flex items-center gap-2 mb-2">
            <Recycle className="w-4 h-4 text-emerald-400" />
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                复用观察指南
            </h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10px] text-slate-400 leading-relaxed">
            <p>
                观察特定颜色的 <span className="text-slate-200 font-bold">Slot</span>（例如红色 Slot #0）。
                当列表向上滚动，Slot #0 滚出视口顶部时，它并不会被销毁。
            </p>
            <p>
                相反，它会触发 <span className="text-indigo-400 font-bold">Recycling</span>，其位置（top）会被实时更新到列表末尾，并重新填充新的数据。
                已关闭 CSS 过渡效果以确保在高频滚动下视图仍能保持绝对同步。
            </p>
        </div>
      </div>
    </div>
  );
};