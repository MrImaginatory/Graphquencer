import FileUpload from './components/FileUpload';
import GraphCanvas from './components/GraphCanvas';
import FilterPanel from './components/FilterPanel';
import NodeDetailPanel from './components/NodeDetailPanel';
import { useGraphStore } from './store/useGraphStore';
import type { ForceGraphMethods } from 'react-force-graph-2d';
import { useRef } from 'react';
import { Activity } from 'lucide-react';

function App() {
  const fgRef = useRef<ForceGraphMethods>(null);
  const { fullData, isLoading } = useGraphStore();

  const hasData = fullData.nodes.length > 0;

  const handleFocusNode = (nodeId: string) => {
    const node = fullData.nodes.find(n => n.id === nodeId);
    if (node && (node as any).x !== undefined) {
      fgRef.current?.centerAt((node as any).x, (node as any).y, 1000);
      fgRef.current?.zoom(3, 1000);
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-ps-black font-sst">
      {/* Background Ambience Layer */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-ps-blue/10 blur-[120px] rounded-full animate-ps-glow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-ps-cyan/5 blur-[120px] rounded-full animate-ps-glow" style={{ animationDelay: '-1.5s' }}></div>
      </div>

      {/* Masthead - Refined Editorial */}
      <header className="h-20 flex items-center justify-between px-ps-32 sm:px-ps-48 bg-ps-black/80 backdrop-blur-md border-b border-ps-white/5 shrink-0 z-50">
        <div className="flex items-center gap-ps-24">
          <div className="flex items-center gap-ps-12">
            <img src="/logo.svg" alt="Graphify Logo" className="w-10 h-10 object-contain" />
            <div className="h-6 w-[1px] bg-ps-white/10 mx-ps-12 hidden sm:block"></div>
            <h1 className="ps-display-s text-ps-white hidden sm:block">
              Graphify<span className="font-medium text-ps-blue">Visualizer</span>
            </h1>
          </div>
          
          {isLoading && (
            <div className="flex items-center gap-ps-12 px-ps-16 py-ps-6 bg-ps-blue/10 rounded-ps-pill border border-ps-blue/20">
              <div className="w-1.5 h-1.5 rounded-full bg-ps-blue animate-pulse"></div>
              <span className="ps-micro-caption font-medium tracking-[0.05em] text-ps-blue">Processing</span>
            </div>
          )}
        </div>

        <FileUpload />
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden flex flex-col z-10">
        {hasData ? (
          <div className="absolute inset-0 flex flex-col">
            <div className="flex-1 relative">
              <GraphCanvas onRef={(ref) => (fgRef.current = ref.current)} />
              <div className="ps-vignette absolute inset-0 z-10"></div>
            </div>
            <FilterPanel />
            <NodeDetailPanel onFocusNode={handleFocusNode} />
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center relative px-ps-32 py-ps-64 overflow-y-auto no-scrollbar">
            <div className="w-full max-w-4xl flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-12 duration-1000">
              {/* Animated Core Icon */}
              <div className="relative mb-ps-48 group">
                <div className="absolute inset-0 bg-ps-blue/20 blur-[40px] rounded-full group-hover:bg-ps-blue/40 transition-all duration-700 animate-ps-glow"></div>
                <div className="w-ps-64 h-ps-64 bg-ps-black rounded-ps-24 border border-ps-white/10 flex items-center justify-center shadow-ps-80 relative z-10 transform group-hover:scale-110 transition-transform duration-500 overflow-hidden">
                  <img src="/logo.svg" alt="Logo" className="w-12 h-12 object-contain" />
                </div>
              </div>
              
              <h2 className="ps-display-xl text-ps-white mb-ps-24 tracking-tighter">
                Visualize Your <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-ps-white via-ps-blue to-ps-cyan">Architectural Intent</span>
              </h2>
              
              <p className="ps-display-s text-ps-gray max-w-2xl mb-ps-64 font-light leading-relaxed">
                A high-performance neural engine for navigating complex codebases. 
                Experience architectural clarity through a precision-engineered interface.
              </p>

              <div className="flex justify-center w-full mt-12">
                <button
                  onClick={() => document.querySelector<HTMLInputElement>('input[type="file"]')?.click()}
                  className="flex items-center justify-center gap-3 px-6 h-[48px] bg-[#0070cc] text-white rounded-[999px] font-[500] text-[18px] tracking-[0.4px] transition-all duration-[180ms] ease-in-out border-2 border-transparent hover:bg-[#1eaedb] hover:border-white hover:shadow-[0_0_0_2px_#0070cc] hover:scale-[1.2] origin-center"
                >
                  <Activity size={18} strokeWidth={2} />
                  <span>Initialize System</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

    </div>
  );
}

export default App;


