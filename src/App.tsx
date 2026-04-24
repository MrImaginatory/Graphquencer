import FileUpload from './components/FileUpload';
import GraphCanvas from './components/GraphCanvas';
import FilterPanel from './components/FilterPanel';
import NodeDetailPanel from './components/NodeDetailPanel';
import { useGraphStore } from './store/useGraphStore';
import type { ForceGraphMethods } from 'react-force-graph-2d';
import { useRef } from 'react';

function App() {
  const fgRef = useRef<ForceGraphMethods>(null);
  const { fullData, isLoading, setData, setLoading } = useGraphStore();

  const hasData = fullData.nodes.length > 0;

  const handleFocusNode = (nodeId: string) => {
    const node = fullData.nodes.find(n => n.id === nodeId);
    if (node && (node as any).x !== undefined) {
      fgRef.current?.centerAt((node as any).x, (node as any).y, 1000);
      fgRef.current?.zoom(3, 1000);
    }
  };

  // const loadDefaultGraph = async () => {
  //   setLoading(true);
  //   try {
  //     const response = await fetch('/graph.json');
  //     if (!response.ok) throw new Error('Local graph.json not found');
  //     const text = await response.text();

  //     const worker = new Worker(new URL('./utils/graphWorker.ts', import.meta.url), {
  //       type: 'module'
  //     });

  //     worker.onmessage = (e) => {
  //       if (e.data.type === 'SUCCESS') {
  //         setData(e.data.data);
  //         setLoading(false);
  //         worker.terminate();
  //       } else {
  //         console.error('Worker error:', e.data.error);
  //         alert('Failed to parse the local graph.');
  //         setLoading(false);
  //         worker.terminate();
  //       }
  //     };

  //     worker.postMessage(text);
  //   } catch (error) {
  //     console.error('Failed to load local graph:', error);
  //     alert('Could not find graph.json in the public folder or failed to process it.');
  //     setLoading(false);
  //   }
  // };


  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      <header className="h-16 flex items-center justify-between px-6 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 shrink-0 z-10">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold tracking-tight text-white">
            Graphify<span className="text-blue-400">Visualization</span>
          </h1>
          {isLoading && (
            <div className="flex items-center gap-2 text-slate-400 animate-pulse">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
              <span className="text-xs font-medium uppercase tracking-wider text-blue-400">Processing Graph...</span>
            </div>
          )}
        </div>

        <FileUpload />
      </header>

      <main className="flex-1 relative">
        {hasData ? (
          <>
            <GraphCanvas onRef={(ref) => (fgRef.current = ref.current)} />
            <FilterPanel />
            <NodeDetailPanel onFocusNode={handleFocusNode} />
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <div className="w-24 h-24 bg-slate-900 rounded-3xl flex items-center justify-center mb-8 border border-slate-800 shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors"></div>
              <div className="w-12 h-12 border-4 border-slate-800 border-t-blue-500 rounded-full animate-spin"></div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-3">Visualize Your Codebase</h2>
            <p className="text-slate-400 max-w-md mb-10 leading-relaxed">
              Upload a codebase graph or load the default file to explore dependencies, communities, and structures in a high-performance interactive canvas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                onClick={() => document.querySelector<HTMLInputElement>('input[type="file"]')?.click()}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold transition-all shadow-xl shadow-blue-900/40 active:scale-95 flex items-center justify-center gap-2"
              >
                Select JSON File
              </button>
              {/* <button
                onClick={loadDefaultGraph}
                disabled={isLoading}
                className="px-8 py-3 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white rounded-xl font-semibold transition-all border border-slate-700 active:scale-95"
              >
                Load Local graph.json
              </button> */}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left max-w-2xl w-full">
              <div className="p-4 bg-slate-900/40 rounded-xl border border-slate-800/50">
                <h3 className="text-blue-400 font-semibold mb-1 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  Performance
                </h3>
                <p className="text-slate-500 text-sm">Hardware-accelerated canvas supports 100k+ nodes smoothly.</p>
              </div>
              <div className="p-4 bg-slate-900/40 rounded-xl border border-slate-800/50">
                <h3 className="text-blue-400 font-semibold mb-1 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  Constraints
                </h3>
                <p className="text-slate-500 text-sm">Maximum file size is capped at 100MB for browser stability.</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

