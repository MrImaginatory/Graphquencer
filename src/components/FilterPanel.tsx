import React, { useMemo } from 'react';
import { Search, Filter, X, Hash, FileCode, Share2, ChevronDown } from 'lucide-react';
import { useGraphStore } from '../store/useGraphStore';

const FilterPanel: React.FC = () => {
  const { fullData, filters, setFilters, resetFilters, isFilterOpen, setFilterOpen } = useGraphStore();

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
      className={`fixed bottom-[90px] sm:bottom-[100px] left-1/2 -translate-x-1/2 w-[calc(100vw-32px)] sm:w-[520px] max-w-[520px] max-h-[70vh] sm:max-h-[80vh] bg-[#121314] border border-white/10 rounded-[24px] shadow-[0_5px_9px_0_rgba(0,0,0,0.8)] overflow-hidden flex flex-col z-[150] transition-all duration-300 ${
        isFilterOpen 
          ? 'translate-y-0 opacity-100' 
          : 'translate-y-[20px] opacity-0 pointer-events-none'
      }`}
    >
      {/* Header - Quiet Authority */}
      <div className="relative p-5 sm:p-6 pb-4 border-b border-white/10 bg-[#000000] shrink-0 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-full bg-[#0070cc]/10 flex items-center justify-center shrink-0">
            <Filter size={16} className="text-[#0070cc]" />
          </div>
          <div className="min-w-0">
            <h2 className="text-[18px] sm:text-[22px] font-[300] tracking-[0.1px] text-white truncate">Graph Filters</h2>
            <p className="text-[11px] text-[#6b6b6b] tracking-[0.1em] uppercase truncate">System Neural Constraints</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button 
            onClick={resetFilters}
            className="text-[12px] font-medium text-[#cccccc] hover:text-[#0070cc] transition-colors px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-[999px] uppercase tracking-widest"
          >
            Reset
          </button>
          <button 
            onClick={() => setFilterOpen(false)}
            className="w-8 h-8 flex items-center justify-center text-[#cccccc] hover:text-white transition-all rounded-full bg-white/5 hover:bg-white/10 shrink-0"
          >
            <X size={16} className="sm:hidden" />
            <ChevronDown size={18} className="hidden sm:block" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 sm:space-y-8 no-scrollbar bg-[#121314]">
        {/* Search */}
        <div className="space-y-3">
          <label className="text-[12px] tracking-[0.1px] text-[#0070cc] font-medium flex items-center gap-2">
            <Search size={14} />
            Neural Search
          </label>
          <div className="relative">
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value })}
              placeholder="Filter nodes by identity..."
              className="w-full bg-[#000000] border border-white/10 rounded-[12px] py-3 pl-4 pr-10 text-[14px] text-white placeholder:text-[#6b6b6b] focus:outline-none focus:border-[#0070cc] transition-all shadow-[0_5px_9px_0_rgba(0,0,0,0.06)]"
            />
            {filters.search && (
              <button 
                onClick={() => setFilters({ search: '' })}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b6b6b] hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Degree Filter */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-[12px] tracking-[0.1px] text-[#0070cc] font-medium flex items-center gap-2">
              <Share2 size={14} />
              System Connectivity
            </label>
            <span className="text-[12px] font-medium text-white bg-[#0070cc] px-3 py-1 rounded-[999px]">{filters.minDegree}</span>
          </div>
          <div className="px-1">
            <input
              type="range"
              min="0"
              max="20"
              step="1"
              value={filters.minDegree}
              onChange={(e) => setFilters({ minDegree: parseInt(e.target.value) })}
              className="w-full h-1 bg-white/10 rounded-[999px] appearance-none cursor-pointer accent-[#0070cc]"
            />
          </div>
        </div>

        {/* File Types */}
        <div className="space-y-3">
          <label className="text-[12px] tracking-[0.1px] text-[#0070cc] font-medium flex items-center gap-2">
            <FileCode size={14} />
            Resource Categories
          </label>
          <div className="flex flex-wrap gap-2">
            {stats.fileTypes.map(type => (
              <button
                key={type}
                onClick={() => toggleFileType(type)}
                className={`px-4 py-2 rounded-[999px] text-[13px] font-medium transition-all duration-[180ms] ease-in-out border-2 ${
                  filters.fileTypes.includes(type)
                    ? 'bg-[#0070cc] border-transparent text-white hover:bg-[#1eaedb] hover:border-white hover:shadow-[0_0_0_2px_#0070cc] hover:scale-[1.1] z-10'
                    : 'bg-white/5 border-transparent text-[#cccccc] hover:bg-white/10 hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Relation Types */}
        <div className="space-y-3">
          <label className="text-[12px] tracking-[0.1px] text-[#1eaedb] font-medium flex items-center gap-2">
            <Share2 size={14} className="rotate-90" />
            Neural Link Types
          </label>
          <div className="flex flex-wrap gap-2">
            {stats.relationTypes.map(type => (
              <button
                key={type}
                onClick={() => toggleRelationType(type)}
                className={`px-4 py-2 rounded-[999px] text-[13px] font-medium transition-all duration-[180ms] ease-in-out border-2 ${
                  filters.relationTypes.includes(type)
                    ? 'bg-[#1eaedb] border-transparent text-[#121314] hover:bg-[#ffffff] hover:border-[#1eaedb] hover:shadow-[0_0_0_2px_#1eaedb] hover:scale-[1.1] z-10'
                    : 'bg-white/5 border-transparent text-[#cccccc] hover:bg-white/10 hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Communities */}
        <div className="space-y-3">
          <label className="text-[12px] tracking-[0.1px] text-[#0070cc] font-medium flex items-center gap-2">
            <Hash size={14} />
            Community Clusters
          </label>
          <div className="grid grid-cols-4 sm:grid-cols-4 gap-2">
            {stats.communities.slice(0, 12).map(comm => (
              <button
                key={comm}
                onClick={() => toggleCommunity(comm)}
                className={`py-2 rounded-[12px] text-[13px] font-medium transition-all duration-[180ms] ease-in-out border-2 ${
                  filters.communities.includes(comm)
                    ? 'bg-[#0070cc] border-transparent text-white hover:bg-[#1eaedb] hover:border-white hover:shadow-[0_0_0_2px_#0070cc] hover:scale-[1.1] z-10'
                    : 'bg-white/5 border-transparent text-[#cccccc] hover:bg-white/10 hover:text-white'
                }`}
              >
                #{comm}
              </button>
            ))}
          </div>
          {stats.communities.length > 12 && (
            <p className="text-[12px] text-[#6b6b6b] text-center mt-2">Showing first 12 community clusters</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;

