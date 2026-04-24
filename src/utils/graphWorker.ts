import { transformGraphData } from './graphParser';

self.onmessage = (event: MessageEvent<string>) => {
  try {
    const json = JSON.parse(event.data);
    const transformed = transformGraphData(json);
    
    // Calculate degrees for each node
    const degrees: Record<string, number> = {};
    transformed.links.forEach(link => {
      degrees[link.source] = (degrees[link.source] || 0) + 1;
      degrees[link.target] = (degrees[link.target] || 0) + 1;
    });

    transformed.nodes.forEach((node: any) => {
      node.degree = degrees[node.id] || 0;
    });

    self.postMessage({ type: 'SUCCESS', data: transformed });
  } catch (error) {
    self.postMessage({ type: 'ERROR', error: error instanceof Error ? error.message : String(error) });
  }
};
