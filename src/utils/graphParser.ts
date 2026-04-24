import type { ForceGraphData, ForceGraphNode, ForceGraphLink } from '../types/graph';

export const transformGraphData = (data: any): ForceGraphData => {
  if (!data) {
    return { nodes: [], links: [] };
  }

  const nodes: ForceGraphNode[] = [];
  const links: ForceGraphLink[] = [];
  const nodeMap = new Map<string, number>(); // ID -> Index in nodes array

  const addNode = (n: any, preferredId?: string): string => {
    // Generate a robust ID
    let id: string;
    if (preferredId !== undefined && preferredId !== null) {
      id = String(preferredId);
    } else {
      const baseId = (n.id !== undefined && n.id !== null) ? String(n.id) : String(n.name || n.label || n.title || `node-${nodes.length}`);
      id = baseId;
      // If collision, append a counter
      let counter = 1;
      while (nodeMap.has(id)) {
        id = `${baseId}_${counter++}`;
      }
    }
    
    if (!nodeMap.has(id)) {
      nodeMap.set(id, nodes.length);
      nodes.push({
        id,
        name: String(n.name || n.label || n.title || id),
        group: Number(n.group || n.community || n.category || 0),
        sourceFile: String(n.sourceFile || n.source_file || 'unknown'),
        fileType: String(n.fileType || n.file_type || n.type || 'unknown'),
        degree: 0 
      });
    }
    return id;
  };

  // Case 1: Standard Graph format { nodes: [], links: [] } or { nodes: [], edges: [] }
  const rawNodes = data.nodes || data.vertices;
  const rawLinks = data.links || data.edges || data.connections;

  if (rawNodes && Array.isArray(rawNodes)) {
    rawNodes.forEach((n: any) => addNode(n));
    
    if (rawLinks && Array.isArray(rawLinks)) {
      rawLinks.forEach((e: any) => {
        let source = String(e.source);
        let target = String(e.target);

        // Handle numeric indices (common in some D3/Vega formats)
        if (typeof e.source === 'number' && e.source < nodes.length && !nodeMap.has(source)) {
          source = nodes[e.source].id;
        }
        if (typeof e.target === 'number' && e.target < nodes.length && !nodeMap.has(target)) {
          target = nodes[e.target].id;
        }

        links.push({
          source,
          target,
          type: String(e.relation || e.type || e.value || 'relates')
        });
      });
    }
  } 
  // Case 2: Adjacency List format { "node1": ["node2", "node3"], ... }
  else if (typeof data === 'object' && !Array.isArray(data) && Object.values(data).length > 0 && Object.values(data).every(val => Array.isArray(val))) {
    Object.keys(data).forEach(key => addNode({ id: key }));
    Object.entries(data).forEach(([source, targets]: [string, any]) => {
      targets.forEach((target: any) => {
        const targetId = String(target);
        addNode({ id: targetId }); // Ensure target node exists
        links.push({
          source,
          target: targetId,
          type: 'link'
        });
      });
    });
  }
  // Case 3: Hierarchical / Generic JSON Tree
  else {
    const processRecursive = (item: any, parentId?: string, keyName?: string) => {
      if (item === undefined) return;

      let nodeData: any;
      if (item !== null && typeof item === 'object') {
        nodeData = { ...item };
        if (keyName) nodeData.name = keyName;
      } else {
        nodeData = { 
          name: keyName ? `${keyName}: ${item}` : String(item),
          value: item,
          file_type: typeof item
        };
      }

      const id = addNode(nodeData);
      
      if (parentId) {
        links.push({
          source: parentId,
          target: id,
          type: 'property'
        });
      }

      if (item !== null && typeof item === 'object') {
        const explicitChildren = item.children || item.branches || item.branchDs || item.subnodes || item.items;
        
        if (explicitChildren && Array.isArray(explicitChildren)) {
          processRecursive(explicitChildren, id);
        } else if (Array.isArray(item)) {
          item.forEach((val, index) => {
            processRecursive(val, id, `${keyName || 'item'}[${index}]`);
          });
        } else {
          Object.entries(item).forEach(([key, val]) => {
            if (['id', 'name', 'label', 'title'].includes(key) && typeof val !== 'object') return;
            processRecursive(val, id, key);
          });
        }
      }
    };

    processRecursive(data, undefined, data.name || data.label || data.title || 'Root');
  }

  return { nodes, links };
};
