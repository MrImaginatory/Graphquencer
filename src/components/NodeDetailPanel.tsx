import React from 'react';
import { X, Share2, FileCode, ChevronRight, Target } from 'lucide-react';
import { useGraphStore } from '../store/useGraphStore';
import { useNodeNeighbors } from '../hooks/useNodeNeighbors';

interface NodeDetailPanelProps {
  onFocusNode?: (nodeId: string) => void;
}

const NodeDetailPanel: React.FC<NodeDetailPanelProps> = ({ onFocusNode }) => {
  const { selectedNode, setSelectedNode } = useGraphStore();
  const { neighbors } = useNodeNeighbors(selectedNode?.id || null);

  if (!selectedNode) return null;

  return (
    <div className="fixed inset-0 p-4 sm:p-0 sm:inset-auto sm:top-24 sm:left-12 flex items-center justify-center sm:items-start sm:justify-start z-[200] pointer-events-none">
      <div className="pointer-events-auto w-[calc(100vw-32px)] sm:w-[440px] max-w-[440px] max-h-[85vh] sm:max-h-[calc(100vh-140px)] bg-[#121314] rounded-[24px] shadow-[0_5px_9px_0_rgba(0,0,0,0.8)] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 sm:slide-in-from-left duration-500 relative border border-white/10">
        {/* Header - Quiet Authority */}
        <div className="relative p-6 sm:p-8 pb-5 sm:pb-6 border-b border-white/10 bg-[#000000] shrink-0">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: `hsl(${selectedNode.group * 40}, 70%, 60%)` }}></div>
              <span className="text-[12px] tracking-[0.1px] text-ps-blue font-medium">Neural Identity</span>
            </div>
            <button 
              onClick={() => setSelectedNode(null)}
              className="w-10 h-10 flex items-center justify-center text-[#cccccc] hover:text-white transition-all rounded-full bg-white/5 hover:bg-white/10 shrink-0"
            >
              <X strokeWidth={1.5} size={20} />
            </button>
          </div>
          
          <h2 className="text-[28px] sm:text-[35px] text-white leading-[1.25] font-[300] tracking-[0.1px] truncate" title={selectedNode.name}>
            {selectedNode.name}
          </h2>
          
          <div className="mt-4 flex items-center gap-3 flex-wrap">
             <span className="text-[14px] text-[#6b6b6b] font-normal">Community Channel {selectedNode.group}</span>
             <div className="w-[4px] h-[4px] rounded-full bg-white/20"></div>
             <span className="text-[14px] text-ps-cyan font-medium">{selectedNode.degree} Active Links</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 no-scrollbar bg-[#121314]">
          {/* Action Row - Precision Tools */}
          <div className="flex gap-3">
            <button 
              onClick={() => onFocusNode?.(selectedNode.id)}
              className="w-full flex items-center justify-center gap-3 py-[12px] h-[48px] bg-[#0070cc] text-white rounded-[999px] transition-all duration-[180ms] ease-in-out border-2 border-transparent hover:bg-[#1eaedb] hover:border-white hover:shadow-[0_0_0_2px_#0070cc] hover:scale-[1.2] group origin-center z-10"
            >
              <Target strokeWidth={2} size={18} className="text-white" />
              <span className="font-[500] text-[18px] tracking-[0.4px]">Target Focus</span>
            </button>
          </div>

          {/* Properties - Semantic Grid */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 px-1">
              <FileCode strokeWidth={1.5} size={16} className="text-[#6b6b6b]" />
              <span className="text-[14px] font-[500] text-[#6b6b6b]">Source Resolution</span>
            </div>
            <div className="group relative">
              <div className="text-[14px] font-mono leading-[1.5] text-[#cccccc] bg-[#000000] p-4 rounded-[6px] border border-white/10 break-all transition-all shadow-[0_5px_9px_0_rgba(0,0,0,0.06)]">
                <span className="text-[#6b6b6b] mr-2 select-none">$</span>
                {selectedNode.sourceFile}
              </div>
            </div>
          </div>

          {/* Connections - Proximity Map */}
          <div className="space-y-5">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-3">
                <Share2 strokeWidth={1.5} size={16} className="text-[#6b6b6b]" />
                <span className="text-[14px] font-[500] text-[#6b6b6b]">Neural Proximity</span>
              </div>
              <span className="text-[14px] text-ps-blue font-medium">
                {neighbors.length} Adjacent Nodes
              </span>
            </div>
            
            <div className="space-y-1">
              {neighbors.slice(0, 5).map(neighbor => (
                <button
                  key={neighbor.id}
                  onClick={() => setSelectedNode(neighbor)}
                  className="w-full flex items-center justify-between p-4 rounded-[12px] bg-[#000000] hover:bg-[#1a1a1a] transition-colors border border-transparent shadow-[0_5px_9px_0_rgba(0,0,0,0.06)] group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-[6px] h-[6px] rounded-full bg-[#6b6b6b] group-hover:bg-[#1eaedb] transition-colors"></div>
                    <span className="text-[16px] text-white truncate font-normal group-hover:text-[#1eaedb] transition-colors">{neighbor.name}</span>
                  </div>
                  <ChevronRight strokeWidth={1.5} size={18} className="text-[#6b6b6b] group-hover:text-[#1eaedb] transition-colors" />
                </button>
              ))}
              
              {neighbors.length > 5 && (
                <div className="pt-3 text-center">
                  <span className="text-[14px] text-[#6b6b6b] font-normal">+ {neighbors.length - 5} Additional Connections</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NodeDetailPanel;

