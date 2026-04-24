export interface GraphifyNode {
  id: string;
  label: string;
  community: number;
  source_file: string;
  file_type: string;
  [key: string]: any;
}

export interface GraphifyEdge {
  source: string;
  target: string;
  relation: string;
  [key: string]: any;
}

export interface GraphifyData {
  nodes: GraphifyNode[];
  links: GraphifyEdge[];
}

export interface ForceGraphNode {
  id: string;
  name: string;
  group: number;
  sourceFile: string;
  fileType: string;
  degree: number;
}

export interface ForceGraphLink {
  source: string;
  target: string;
  type: string;
}

export interface ForceGraphData {
  nodes: ForceGraphNode[];
  links: ForceGraphLink[];
}
