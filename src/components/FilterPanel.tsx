import React, { useMemo } from 'react';
import { Search, Filter, X, Hash, FileCode, Share2, ChevronDown } from 'lucide-react';
import { useGraphStore } from '../store/useGraphStore';
import { useFilteredGraph } from '../hooks/useFilteredGraph';

const FilterPanel: React.FC = () => {
  const { fullData, filters, setFilters, resetFilters, isFilterOpen, setFilterOpen } = useGraphStore();
  const filteredData = useFilteredGraph();

  const stats = useMemo(() => {
    const fileTypes = new Set<string>();
    const communities = new Set<number>();
    const relationTypes = new Set<string>();
    
    fullData.nodes.forEach(node => {
      fileTypes.add(node.fileType);
      communities.add(node.group);
    });

    fullData.links.forEach(link => {
      if (link.type) relationTypes.add(link.type);
    });

    return {
      fileTypes: Array.from(fileTypes).sort(),
      communities: Array.from(communities).sort((a, b) => a - b),
      relationTypes: Array.from(relationTypes).sort(),
    };
  }, [fullData]);

  const toggleFileType = (type: string) => {
    const newTypes = filters.fileTypes.includes(type)
      ? filters.fileTypes.filter(t => t !== type)
      : [...filters.fileTypes, type];
    setFilters({ fileTypes: newTypes });
  };

  const toggleCommunity = (comm: number) => {
    const newComms = filters.communities.includes(comm)
      ? filters.communities.filter(c => c !== comm)
      : [...filters.communities, comm];
    setFilters({ communities: newComms });
  };

  const toggleRelationType = (type: string) => {
    const newTypes = filters.relationTypes.includes(type)
      ? filters.relationTypes.filter(t => t !== type)
      : [...filters.relationTypes, type];
    setFilters({ relationTypes: newTypes });
  };

  if (fullData.nodes.length === 0) return null;

  return (
    <div 
      className={`absolute bottom-24 left-1/2 -translate-x-1/2 w-[92vw] sm:w-[420px] bg-slate-900/90 backdrop-blur-2xl border border-slate-700/50 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col z-30 transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${
        isFilterOpen 
          ? 'translate-y-0 opacity-100' 
          : 'translate-y-12 opacity-0 pointer-events-none'
      }`}
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-800/50 flex items-center justify-between bg-slate-900/40 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-blue-500/10 rounded-lg">
            <Filter size={18} className="text-blue-400" />
          </div>
          <div>
            <h2 className="font-bold text-white text-sm">Graph Filters</h2>
            <p className="text-[10px] text-slate-500 font-medium">Refine your visualization</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={resetFilters}
            className="text-[10px] uppercase tracking-wider font-bold text-slate-500 hover:text-blue-400 transition-colors px-2 py-1"
          >
            Reset
          </button>
          <button 
            onClick={() => setFilterOpen(false)}
            className="p-1.5 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
          >
            <ChevronDown size={20} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 overflow-y-auto max-h-[50vh] sm:max-h-[60vh] space-y-7 custom-scrollbar">
        {/* Search */}
        <div className="space-y-2.5">
          <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
            <Search size={12} className="text-blue-500/70" />
            Search Nodes
          </label>
          <div className="relative">
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value })}
              placeholder="Filter by name..."
              className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-2.5 pl-3.5 pr-10 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all"
            />
            {filters.search && (
              <button 
                onClick={() => setFilters({ search: '' })}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Degree Filter */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
              <Share2 size={12} className="text-blue-500/70" />
              Minimum Connections
            </label>
            <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20">{filters.minDegree}</span>
          </div>
          <div className="px-1">
            <input
              type="range"
              min="0"
              max="20"
              step="1"
              value={filters.minDegree}
              onChange={(e) => setFilters({ minDegree: parseInt(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-blue-500 transition-all hover:bg-slate-700"
            />
          </div>
        </div>

        {/* File Types */}
        <div className="space-y-3.5">
          <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
            <FileCode size={12} className="text-blue-500/70" />
            File Types
          </label>
          <div className="flex flex-wrap gap-2">
            {stats.fileTypes.map(type => (
              <button
                key={type}
                onClick={() => toggleFileType(type)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-200 border ${
                  filters.fileTypes.includes(type)
                    ? 'bg-blue-600 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                    : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-200 hover:border-slate-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Relation Types */}
        <div className="space-y-3.5">
          <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
            <Share2 size={12} className="text-emerald-500/70 rotate-90" />
            Relation Types
          </label>
          <div className="flex flex-wrap gap-2">
            {stats.relationTypes.map(type => (
              <button
                key={type}
                onClick={() => toggleRelationType(type)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-200 border ${
                  filters.relationTypes.includes(type)
                    ? 'bg-emerald-600 border-emerald-500 text-white shadow-[0_0_15px_rgba(5,150,105,0.4)]'
                    : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-200 hover:border-slate-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Communities */}
        <div className="space-y-3.5">
          <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
            <Hash size={12} className="text-blue-500/70" />
            Communities
          </label>
          <div className="grid grid-cols-4 gap-2">
            {stats.communities.slice(0, 12).map(comm => (
              <button
                key={comm}
                onClick={() => toggleCommunity(comm)}
                className={`py-2 rounded-lg text-[10px] font-mono font-bold transition-all border ${
                  filters.communities.includes(comm)
                    ? 'bg-blue-600 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]'
                    : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-400'
                }`}
              >
                #{comm}
              </button>
            ))}
          </div>
          {stats.communities.length > 12 && (
            <p className="text-[10px] text-slate-600 text-center italic mt-2">Showing first 12 of {stats.communities.length} communities</p>
          )}
        </div>
      </div>

      {/* Footer Stats */}
      <div className="p-4 bg-slate-950/30 border-t border-slate-800/50 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Nodes</span>
            <span className="text-xs text-slate-200 font-bold">{filteredData.nodes.length}</span>
          </div>
          <div className="w-px h-6 bg-slate-800"></div>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Links</span>
            <span className="text-xs text-slate-200 font-bold">{filteredData.links.length}</span>
          </div>
        </div>
        <div className="text-[10px] text-blue-400/70 font-medium">
          {((filteredData.nodes.length / fullData.nodes.length) * 100).toFixed(0)}% visible
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;

