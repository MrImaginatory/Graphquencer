import React, { useRef, useState, useCallback, useEffect } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import type { ForceGraphMethods } from 'react-force-graph-2d';
import { useGraphStore } from '../store/useGraphStore';
import { useFilteredGraph } from '../hooks/useFilteredGraph';
import { Maximize, Filter, Plus, Minus } from 'lucide-react';

interface GraphCanvasProps {
  onRef?: (ref: React.RefObject<ForceGraphMethods | null>) => void;
}

const GraphCanvas: React.FC<GraphCanvasProps> = ({ onRef }) => {
  const fgRef = useRef<ForceGraphMethods>(null);
  const { selectedNode, setSelectedNode, hoveredNode, setHoveredNode, isFilterOpen, setFilterOpen } = useGraphStore();
  const filteredData = useFilteredGraph();
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight - 80 });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight - 80
      });
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Highlighting state
  const [highlightNodes, setHighlightNodes] = useState(new Set());
  const [highlightLinks, setHighlightLinks] = useState(new Set());

  useEffect(() => {
    if (onRef) onRef(fgRef);
  }, [onRef]);

  const updateHighlight = useCallback(() => {
    const activeNode = hoveredNode || selectedNode;
    
    if (!activeNode) {
      setHighlightNodes(new Set());
      setHighlightLinks(new Set());
      return;
    }

    const nodes = new Set();
    const links = new Set();

    nodes.add(activeNode.id);
    
    filteredData.links.forEach(link => {
      const sourceId = typeof link.source === 'object' ? (link.source as any).id : link.source;
      const targetId = typeof link.target === 'object' ? (link.target as any).id : link.target;

      if (sourceId === activeNode.id || targetId === activeNode.id) {
        links.add(link);
        nodes.add(sourceId);
        nodes.add(targetId);
      }
    });

    setHighlightNodes(nodes);
    setHighlightLinks(links);
  }, [hoveredNode, selectedNode, filteredData.links]);

  useEffect(() => {
    updateHighlight();
  }, [updateHighlight]);

  const handleNodeClick = useCallback((node: any) => {
    setSelectedNode(node);
    fgRef.current?.centerAt(node.x, node.y, 1000);
    fgRef.current?.zoom(2, 1000);
  }, [setSelectedNode]);


  return (
    <div className="w-full h-full bg-ps-black overflow-hidden relative">
      <ForceGraph2D
        ref={fgRef as any}
        graphData={filteredData}
        width={dimensions.width}
        height={dimensions.height}
        nodeLabel={(node: any) => `
          <div class="p-ps-24 bg-ps-black/90 backdrop-blur-3xl border border-ps-white/10 rounded-ps-20 shadow-ps-80 min-w-[280px] font-sst animate-in fade-in zoom-in-95 duration-300">
            <div class="flex items-center gap-ps-12 mb-ps-16 border-b border-ps-white/10 pb-ps-12">
              <div class="w-ps-8 h-ps-8 rounded-full shadow-ps-focus" style="background-color: hsl(${node.group * 40}, 70%, 60%)"></div>
              <div class="text-[18px] font-medium text-ps-white tracking-tight truncate">${node.name}</div>
            </div>
            <div class="grid grid-cols-2 gap-y-ps-12">
              <div class="flex flex-col">
                <span class="text-[10px] tracking-widest text-ps-gray font-medium">Category</span>
                <span class="text-ps-white text-[13px]">${node.fileType}</span>
              </div>
              <div class="flex flex-col items-end text-right">
                <span class="text-[10px] tracking-widest text-ps-gray font-medium">Signal</span>
                <span class="text-ps-cyan text-[13px] font-medium">${node.degree} links</span>
              </div>
            </div>
            <div class="mt-ps-16 pt-ps-12 border-t border-ps-white/5 flex items-center justify-between">
              <span class="text-[10px] text-ps-gray font-mono tracking-tighter">Community Channel ${node.group}</span>
              <div class="w-2 h-2 rounded-full bg-ps-blue/30"></div>
            </div>
          </div>
        `}
        nodeAutoColorBy="group"
        linkDirectionalArrowLength={3}
        linkDirectionalArrowRelPos={1}
        onNodeClick={handleNodeClick}
        onNodeHover={setHoveredNode as any}
        backgroundColor="#000000"
        linkWidth={(link: any) => highlightLinks.has(link) ? 3 : 0.8}
        linkColor={(link: any) => highlightLinks.has(link) ? '#1eaedb' : 'rgba(255, 255, 255, 0.08)'}
        linkDirectionalParticles={(link: any) => highlightLinks.has(link) ? 4 : 0}
        linkDirectionalParticleWidth={2}
        nodeCanvasObject={(node: any, ctx, globalScale) => {
          const isHighlighted = highlightNodes.has(node.id);
          const isDimmed = highlightNodes.size > 0 && !isHighlighted;
          const isSelected = selectedNode?.id === node.id;
          
          const baseSize = 5;
          let size = isSelected ? baseSize * 1.6 : baseSize;
          if (isHighlighted && !isSelected) size = baseSize * 1.3;

          // Dimmed state
          if (isDimmed) {
            ctx.beginPath();
            ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
            ctx.fill();
            return;
          }

          // PlayStation Signature Interaction Ring
          if (isHighlighted || isSelected) {
            // PlayStation Blue outer ring shadow bloom
            ctx.shadowBlur = 15 / globalScale;
            ctx.shadowColor = '#0070cc';
            
            ctx.beginPath();
            ctx.arc(node.x, node.y, size + 2.5 / globalScale, 0, 2 * Math.PI, false);
            ctx.strokeStyle = '#0070cc';
            ctx.lineWidth = 2.5 / globalScale;
            ctx.stroke();

            ctx.shadowBlur = 0; // Reset shadow

            // White 2px border appearance
            ctx.beginPath();
            ctx.arc(node.x, node.y, size + 0.8 / globalScale, 0, 2 * Math.PI, false);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.8 / globalScale;
            ctx.stroke();
          }

          // Main Node Body (Fill shifts to Cyan on hover)
          ctx.beginPath();
          ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false);
          ctx.fillStyle = isSelected || isHighlighted ? '#1eaedb' : (node.color || '#0070cc');
          ctx.fill();

          // Label (SST font voice)
          if (globalScale > 1.8 || isHighlighted) {
            const fontSize = (isHighlighted ? 15 : 13) / globalScale;
            ctx.font = `${isHighlighted ? '600' : '300'} ${fontSize}px SST, Arial, Helvetica, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = isHighlighted ? '#ffffff' : 'rgba(255, 255, 255, 0.6)';
            
            // Draw text with a very subtle shadow for readability
            ctx.shadowColor = 'rgba(0,0,0,0.5)';
            ctx.shadowBlur = 4 / globalScale;
            ctx.fillText(node.name, node.x, node.y + size + fontSize + 4 / globalScale);
            ctx.shadowBlur = 0;
          }
        }}
        cooldownTicks={100}
        d3AlphaDecay={0.02}
        d3VelocityDecay={0.3}
      />

      {/* PlayStation Control Bar - Premium Floating */}
      <div className="absolute bottom-6 sm:bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-3 z-40 animate-in slide-in-from-bottom-8 duration-700 w-auto max-w-[95vw]">
        <div className="flex items-center bg-[#121314] p-2 rounded-[999px] shadow-[0_5px_9px_0_rgba(0,0,0,0.8)] border border-white/10">
          <button 
            onClick={() => setFilterOpen(!isFilterOpen)} 
            className={`w-[48px] h-[48px] flex items-center justify-center rounded-[999px] transition-all duration-[180ms] shrink-0 border-2 border-transparent ${isFilterOpen ? 'bg-[#0070cc] text-white shadow-[0_0_0_2px_#0070cc] scale-[1.2]' : 'bg-[rgba(255,255,255,0.05)] text-[#cccccc] hover:bg-[#1eaedb] hover:text-white hover:border-white hover:shadow-[0_0_0_2px_#1eaedb] hover:scale-[1.2]'}`}
            title="Neural Filters"
          >
            <Filter strokeWidth={1.5} size={20} />
          </button>
          
          <div className="w-[1px] h-6 bg-white/10 mx-2 shrink-0"></div>

          <div className="flex items-center gap-2">
            <button onClick={() => fgRef.current?.zoom(fgRef.current.zoom() * 1.5, 400)} className="w-[48px] h-[48px] flex items-center justify-center rounded-[999px] bg-[rgba(255,255,255,0.05)] text-[#cccccc] hover:bg-[#1eaedb] hover:text-white hover:border-white hover:shadow-[0_0_0_2px_#1eaedb] hover:scale-[1.2] transition-all duration-[180ms] shrink-0 border-2 border-transparent" title="Zoom In">
              <Plus strokeWidth={1.5} size={20} />
            </button>
            <button onClick={() => fgRef.current?.zoom(fgRef.current.zoom() * 0.7, 400)} className="w-[48px] h-[48px] flex items-center justify-center rounded-[999px] bg-[rgba(255,255,255,0.05)] text-[#cccccc] hover:bg-[#1eaedb] hover:text-white hover:border-white hover:shadow-[0_0_0_2px_#1eaedb] hover:scale-[1.2] transition-all duration-[180ms] shrink-0 border-2 border-transparent" title="Zoom Out">
              <Minus strokeWidth={1.5} size={20} />
            </button>
          </div>
          
          <div className="w-[1px] h-6 bg-white/10 mx-2 shrink-0"></div>

          <button onClick={() => fgRef.current?.zoomToFit(400)} className="w-[48px] h-[48px] flex items-center justify-center rounded-[999px] bg-[rgba(255,255,255,0.05)] text-[#cccccc] hover:bg-[#1eaedb] hover:text-white hover:border-white hover:shadow-[0_0_0_2px_#1eaedb] hover:scale-[1.2] transition-all duration-[180ms] shrink-0 border-2 border-transparent" title="Fit to View">
            <Maximize strokeWidth={1.5} size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GraphCanvas;

