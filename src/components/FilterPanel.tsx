import React, { useMemo } from 'react';
import { Search, Filter, X, Hash, FileCode, Share2 } from 'lucide-react';
import { useGraphStore } from '../store/useGraphStore';
import { useFilteredGraph } from '../hooks/useFilteredGraph';

const FilterPanel: React.FC = () => {
  const { fullData, filters, setFilters, resetFilters } = useGraphStore();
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
    <div className="absolute top-20 right-6 w-80 max-h-[calc(100vh-120px)] bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-20 transition-all duration-300">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
        <div className="flex items-center gap-2 font-semibold text-white">
          <Filter size={18} className="text-blue-400" />
          <span>Graph Filters</span>
        </div>
        <button 
          onClick={resetFilters}
          className="text-xs text-slate-500 hover:text-blue-400 transition-colors flex items-center gap-1"
        >
          <X size={14} />
          Reset
        </button>
      </div>

      <div className="p-4 overflow-y-auto space-y-6 custom-scrollbar">
        {/* Search */}
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
            <Search size={12} />
            Search Nodes
          </label>
          <div className="relative">
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value })}
              placeholder="Filter by name..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-3 pr-8 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50 transition-colors"
            />
            {filters.search && (
              <button 
                onClick={() => setFilters({ search: '' })}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Degree Filter */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
              <Share2 size={12} />
              Minimum Connections
            </label>
            <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded">{filters.minDegree}</span>
          </div>
          <input
            type="range"
            min="0"
            max="20"
            step="1"
            value={filters.minDegree}
            onChange={(e) => setFilters({ minDegree: parseInt(e.target.value) })}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
        </div>

        {/* File Types */}
        <div className="space-y-3">
          <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
            <FileCode size={12} />
            File Types
          </label>
          <div className="flex flex-wrap gap-2">
            {stats.fileTypes.map(type => (
              <button
                key={type}
                onClick={() => toggleFileType(type)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                  filters.fileTypes.includes(type)
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Relation Types */}
        <div className="space-y-3">
          <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
            <Share2 size={12} className="rotate-90" />
            Relation Types
          </label>
          <div className="flex flex-wrap gap-2">
            {stats.relationTypes.map(type => (
              <button
                key={type}
                onClick={() => toggleRelationType(type)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                  filters.relationTypes.includes(type)
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Communities */}
        <div className="space-y-3">
          <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
            <Hash size={12} />
            Communities
          </label>
          <div className="grid grid-cols-4 gap-2">
            {stats.communities.slice(0, 12).map(comm => (
              <button
                key={comm}
                onClick={() => toggleCommunity(comm)}
                className={`py-1.5 rounded-md text-[10px] font-mono transition-all border ${
                  filters.communities.includes(comm)
                    ? 'bg-blue-600 border-blue-500 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-700'
                }`}
              >
                #{comm}
              </button>
            ))}
          </div>
          {stats.communities.length > 12 && (
            <p className="text-[10px] text-slate-600 text-center italic">Showing first 12 of {stats.communities.length} communities</p>
          )}
        </div>
      </div>


      <div className="p-3 bg-slate-950/50 border-t border-slate-800 flex justify-between items-center">
        <span className="text-[10px] text-slate-500">
          Showing <span className="text-slate-300 font-bold">{filteredData.nodes.length}</span> nodes
        </span>
        <span className="text-[10px] text-slate-500">
          <span className="text-slate-300 font-bold">{filteredData.links.length}</span> links
        </span>
      </div>
    </div>
  );
};

export default FilterPanel;

