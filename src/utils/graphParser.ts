import type { GraphifyData, ForceGraphData } from '../types/graph';

export const transformGraphData = (data: GraphifyData): ForceGraphData => {
  if (!data || !data.nodes || !data.links) {
    return { nodes: [], links: [] };
  }

  // Calculate degrees
  const degreeMap = new Map<string, number>();
  data.links.forEach(link => {
    degreeMap.set(link.source, (degreeMap.get(link.source) || 0) + 1);
    degreeMap.set(link.target, (degreeMap.get(link.target) || 0) + 1);
  });

  const nodes = data.nodes.map((n) => ({
    id: n.id,
    name: n.label,
    group: n.community || 0,
    sourceFile: n.source_file,
    fileType: n.file_type,
    degree: degreeMap.get(n.id) || 0
  }));

  const links = data.links.map((e) => ({
    source: e.source,
    target: e.target,
    type: e.relation,
  }));

  return { nodes, links };
};
