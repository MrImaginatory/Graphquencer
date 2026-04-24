import { useMemo } from 'react';
import { useGraphStore } from '../store/useGraphStore';

export const useNodeNeighbors = (nodeId: string | null) => {
  const { fullData } = useGraphStore();

  return useMemo(() => {
    if (!nodeId) return { neighbors: [], links: [] };

    const links = fullData.links.filter(link => {
      const sourceId = typeof link.source === 'object' ? (link.source as any).id : link.source;
      const targetId = typeof link.target === 'object' ? (link.target as any).id : link.target;
      return sourceId === nodeId || targetId === nodeId;
    });

    const neighborIds = new Set<string>();
    links.forEach(link => {
      const sourceId = typeof link.source === 'object' ? (link.source as any).id : link.source;
      const targetId = typeof link.target === 'object' ? (link.target as any).id : link.target;
      if (sourceId !== nodeId) neighborIds.add(sourceId);
      if (targetId !== nodeId) neighborIds.add(targetId);
    });

    const neighbors = fullData.nodes.filter(node => neighborIds.has(node.id));

    return { neighbors, links };
  }, [fullData, nodeId]);
};
