import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ForceGraphData, ForceGraphNode } from '../types/graph';

export interface GraphFilters {
  fileTypes: string[];
  communities: number[];
  relationTypes: string[];
  minDegree: number;
  search: string;
}

interface GraphState {
  fullData: ForceGraphData; // Original data source
  selectedNode: ForceGraphNode | null;
  hoveredNode: ForceGraphNode | null;
  isLoading: boolean;
  filters: GraphFilters;
  isFilterOpen: boolean;
  setData: (data: ForceGraphData) => void;
  setSelectedNode: (node: ForceGraphNode | null) => void;
  setHoveredNode: (node: ForceGraphNode | null) => void;
  setLoading: (loading: boolean) => void;
  setFilters: (filters: Partial<GraphFilters>) => void;
  setFilterOpen: (open: boolean) => void;
  resetFilters: () => void;
}

const initialFilters: GraphFilters = {
  fileTypes: [],
  communities: [],
  relationTypes: [],
  minDegree: 0,
  search: '',
};

export const useGraphStore = create<GraphState>()(
  persist(
    (set) => ({
      fullData: { nodes: [], links: [] },
      selectedNode: null,
      hoveredNode: null,
      isLoading: false,
      filters: initialFilters,
      isFilterOpen: false,
      setData: (data) => set({ fullData: data }),
      setSelectedNode: (node) => set({ selectedNode: node }),
      setHoveredNode: (node) => set({ hoveredNode: node }),
      setLoading: (loading) => set({ isLoading: loading }),
      setFilters: (newFilters) => set((state) => ({ 
        filters: { ...state.filters, ...newFilters } 
      })),
      setFilterOpen: (open) => set({ isFilterOpen: open }),
      resetFilters: () => set({ filters: initialFilters }),
    }),
    {
      name: 'graph-storage',
      partialize: (state) => ({ filters: state.filters }), // Only persist filters
    }
  )
);
