import { useMemo } from 'react';
import { useGraphStore } from '../store/useGraphStore';

export const useFilteredGraph = () => {
  const { fullData, filters } = useGraphStore();

  const filteredData = useMemo(() => {
    const { fileTypes, communities, minDegree, search, relationTypes } = filters;
    
    // Filter nodes
    const filteredNodes = fullData.nodes.filter(node => {
      if (fileTypes.length > 0 && !fileTypes.includes(node.fileType)) return false;
      if (communities.length > 0 && !communities.includes(node.group)) return false;
      if (node.degree < minDegree) return false;
      if (search && !node.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });

    const nodeIds = new Set(filteredNodes.map(n => n.id));

    // Filter links
    const filteredLinks = fullData.links.filter(link => {
      if (relationTypes.length > 0 && !relationTypes.includes(link.type || '')) return false;
      
      const sourceId = typeof link.source === 'object' ? (link.source as any).id : link.source;
      const targetId = typeof link.target === 'object' ? (link.target as any).id : link.target;
      return nodeIds.has(sourceId) && nodeIds.has(targetId);
    });

    return { nodes: filteredNodes, links: filteredLinks };
  }, [fullData, filters]);


  return filteredData;
};
