import type { GraphifyData, ForceGraphData } from '../types/graph';

export const transformGraphData = (data: GraphifyData): ForceGraphData => {
  if (!data || !data.nodes || !data.links) {
    return { nodes: [], links: [] };
  }

  const nodes = data.nodes.map((n) => ({
    id: n.id,
    name: n.label,
    group: n.community || 0,
    sourceFile: n.source_file,
    fileType: n.file_type,
  }));

  const links = data.links.map((e) => ({
    source: e.source,
    target: e.target,
    type: e.relation,
  }));

  return { nodes, links };
};
