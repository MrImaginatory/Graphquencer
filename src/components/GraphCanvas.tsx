import React, { useRef, useState, useCallback, useEffect } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import type { ForceGraphMethods } from 'react-force-graph-2d';
import { useGraphStore } from '../store/useGraphStore';
import { useFilteredGraph } from '../hooks/useFilteredGraph';
import { ZoomIn, ZoomOut, Maximize, RotateCcw, Filter } from 'lucide-react';

interface GraphCanvasProps {
  onRef?: (ref: React.RefObject<ForceGraphMethods>) => void;
}

const GraphCanvas: React.FC<GraphCanvasProps> = ({ onRef }) => {
  const fgRef = useRef<ForceGraphMethods>(null);
  const { selectedNode, setSelectedNode, hoveredNode, setHoveredNode, isFilterOpen, setFilterOpen } = useGraphStore();
  const filteredData = useFilteredGraph();
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight - 64 }); // Subtract header height

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight - 64
      });
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call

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
    // Center on node
    fgRef.current?.centerAt(node.x, node.y, 1000);
    fgRef.current?.zoom(2, 1000);
  }, [setSelectedNode]);

  const zoomToFit = () => {
    fgRef.current?.zoomToFit(400);
  };

  const zoomIn = () => {
    const currentZoom = fgRef.current?.zoom() || 1;
    fgRef.current?.zoom(currentZoom * 1.5, 400);
  };

  const zoomOut = () => {
    const currentZoom = fgRef.current?.zoom() || 1;
    fgRef.current?.zoom(currentZoom / 1.5, 400);
  };

  const resetCamera = () => {
    fgRef.current?.centerAt(0, 0, 400);
    fgRef.current?.zoom(1, 400);
  };

  return (
    <div className="w-full h-full bg-slate-900 overflow-hidden relative">
      <ForceGraph2D
        ref={fgRef as any}
        graphData={filteredData}
        width={dimensions.width}
        height={dimensions.height}
        nodeLabel={(node: any) => `
          <div class="p-3 bg-slate-900/95 backdrop-blur-md border border-slate-700 rounded-lg shadow-2xl min-w-[150px]">
            <div class="font-bold text-blue-400 mb-2 border-b border-slate-800 pb-1">${node.name}</div>
            <div class="grid grid-cols-2 gap-x-4 gap-y-1 text-[10px]">
              <span class="text-slate-500 uppercase font-bold">Type</span>
              <span class="text-slate-200 text-right font-medium">${node.fileType}</span>
              <span class="text-slate-500 uppercase font-bold">Community</span>
              <span class="text-slate-200 text-right font-medium">#${node.group}</span>
              <span class="text-slate-500 uppercase font-bold">Connections</span>
              <span class="text-slate-200 text-right font-mono font-bold">${node.degree}</span>
            </div>
          </div>
        `}
        nodeAutoColorBy="group"
        linkDirectionalArrowLength={3}
        linkDirectionalArrowRelPos={1}
        onNodeClick={handleNodeClick}
        onNodeHover={setHoveredNode as any}
        backgroundColor="#0f172a"
        linkWidth={(link: any) => highlightLinks.has(link) ? 2 : 0.5}
        linkColor={(link: any) => highlightLinks.has(link) ? '#60a5fa' : 'rgba(255, 255, 255, 0.08)'}
        linkDirectionalParticles={(link: any) => highlightLinks.has(link) ? 4 : 0}
        linkDirectionalParticleWidth={2}
        nodeCanvasObject={(node: any, ctx, globalScale) => {
          const label = node.name;
          const fontSize = 12 / globalScale;
          ctx.font = `${fontSize}px Inter, system-ui, sans-serif`;
          
          const isHighlighted = highlightNodes.has(node.id);
          const isDimmed = highlightNodes.size > 0 && !isHighlighted;
          const isSelected = selectedNode?.id === node.id;

          const size = (isSelected ? 8 : 5);
          
          // Draw circle
          ctx.beginPath();
          ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false);
          ctx.fillStyle = isDimmed ? 'rgba(50, 50, 50, 0.2)' : node.color;
          ctx.fill();

          if (isSelected) {
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2 / globalScale;
            ctx.stroke();
          } else if (isHighlighted) {
            ctx.strokeStyle = '#60a5fa';
            ctx.lineWidth = 2 / globalScale;
            ctx.stroke();
          }

          // Draw label if zoomed in enough or highlighted
          if (globalScale > 1.5 || isHighlighted) {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = isDimmed ? 'rgba(255, 255, 255, 0.1)' : (isHighlighted ? '#fff' : 'rgba(255, 255, 255, 0.6)');
            ctx.fillText(label, node.x, node.y + size + fontSize);
          }
        }}
        cooldownTicks={100}
        d3AlphaDecay={0.02}
        d3VelocityDecay={0.3}
      />

      {/* Control Buttons */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        <div className="flex items-center bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
          <button 
            onClick={() => setFilterOpen(!isFilterOpen)} 
            className={`p-3 transition-all border-r border-slate-800 ${isFilterOpen ? 'text-blue-400 bg-blue-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`} 
            title="Toggle Filters"
          >
            <Filter size={20} />
          </button>
          <button onClick={zoomIn} className="p-3 text-slate-300 hover:text-white hover:bg-slate-800 transition-all border-r border-slate-800" title="Zoom In">
            <ZoomIn size={20} />
          </button>
          <button onClick={zoomOut} className="p-3 text-slate-300 hover:text-white hover:bg-slate-800 transition-all" title="Zoom Out">
            <ZoomOut size={20} />
          </button>
        </div>
        
        <div className="flex items-center bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
          <button onClick={zoomToFit} className="p-3 text-slate-300 hover:text-white hover:bg-slate-800 transition-all border-r border-slate-800" title="Fit to Screen">
            <Maximize size={20} />
          </button>
          <button onClick={resetCamera} className="p-3 text-slate-300 hover:text-white hover:bg-slate-800 transition-all" title="Reset View">
            <RotateCcw size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GraphCanvas;
