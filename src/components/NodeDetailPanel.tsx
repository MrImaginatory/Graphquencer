import React from 'react';
import { X, ExternalLink, Share2, Hash, FileCode, ChevronRight, Target } from 'lucide-react';
import { useGraphStore } from '../store/useGraphStore';
import { useNodeNeighbors } from '../hooks/useNodeNeighbors';

interface NodeDetailPanelProps {
  onFocusNode?: (nodeId: string) => void;
}

const NodeDetailPanel: React.FC<NodeDetailPanelProps> = ({ onFocusNode }) => {
  const { selectedNode, setSelectedNode } = useGraphStore();
  const { neighbors, links } = useNodeNeighbors(selectedNode?.id || null);

  if (!selectedNode) return null;

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vw] sm:w-80 sm:top-20 sm:left-6 sm:right-auto sm:translate-x-0 sm:translate-y-0 max-h-[85vh] sm:max-h-[calc(100vh-120px)] bg-slate-900/95 backdrop-blur-2xl border border-slate-800 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col z-30 animate-in fade-in zoom-in-95 sm:slide-in-from-left duration-300">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className={`w-3 h-3 rounded-full shrink-0`} style={{ backgroundColor: `hsl(${selectedNode.group * 40}, 70%, 60%)` }}></div>
          <h2 className="font-bold text-white truncate text-sm" title={selectedNode.name}>
            {selectedNode.name}
          </h2>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={() => onFocusNode?.(selectedNode.id)}
            className="p-1.5 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all"
            title="Focus Node"
          >
            <Target size={16} />
          </button>
          <button 
            onClick={() => setSelectedNode(null)}
            className="p-1.5 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="p-4 overflow-y-auto space-y-6 custom-scrollbar">
        {/* Basic Info */}
        <div className="grid grid-cols-1 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
              <FileCode size={12} />
              Source File
            </label>
            <div className="text-xs text-slate-300 break-all bg-slate-950/50 p-2 rounded-lg border border-slate-800/50">
              {selectedNode.sourceFile}
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-1 space-y-1">
              <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
                <Hash size={12} />
                Community
              </label>
              <div className="text-xs text-slate-300 bg-slate-950/50 p-2 rounded-lg border border-slate-800/50 font-mono">
                #{selectedNode.group}
              </div>
            </div>
            <div className="flex-1 space-y-1">
              <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
                <Share2 size={12} />
                Connections
              </label>
              <div className="text-xs text-blue-400 bg-blue-500/5 p-2 rounded-lg border border-blue-500/10 font-mono font-bold">
                {selectedNode.degree}
              </div>
            </div>
          </div>
        </div>

        {/* Neighbors */}
        <div className="space-y-3">
          <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <ExternalLink size={12} />
              Connected Nodes
            </span>
            <span className="text-slate-600 font-normal">{neighbors.length} total</span>
          </label>
          
          <div className="space-y-1.5">
            {neighbors.slice(0, 10).map(neighbor => {
              const link = links.find(l => 
                (typeof l.source === 'object' ? (l.source as any).id : l.source) === neighbor.id || 
                (typeof l.target === 'object' ? (l.target as any).id : l.target) === neighbor.id
              );
              
              return (
                <button
                  key={neighbor.id}
                  onClick={() => setSelectedNode(neighbor)}
                  className="w-full flex items-center justify-between p-2 rounded-lg bg-slate-800/30 hover:bg-slate-800/60 border border-transparent hover:border-slate-700 transition-all group"
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: `hsl(${neighbor.group * 40}, 70%, 60%)` }}></div>
                    <span className="text-[11px] text-slate-300 truncate group-hover:text-white">{neighbor.name}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {link?.type && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-slate-900 text-slate-500 border border-slate-800">
                        {link.type}
                      </span>
                    )}
                    <ChevronRight size={12} className="text-slate-600 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </button>
              );
            })}
            
            {neighbors.length > 10 && (
              <p className="text-[10px] text-slate-600 text-center pt-1 italic">
                + {neighbors.length - 10} more connections
              </p>
            )}

            {neighbors.length === 0 && (
              <p className="text-[10px] text-slate-600 text-center py-4 bg-slate-950/30 rounded-lg border border-dashed border-slate-800">
                No direct connections found
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="p-3 bg-slate-950/50 border-t border-slate-800">
        <button
          onClick={() => {
            // Future: Copy info or export subgraph
            navigator.clipboard.writeText(JSON.stringify(selectedNode, null, 2));
          }}
          className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          Copy Node Metadata
        </button>
      </div>
    </div>
  );
};

export default NodeDetailPanel;
