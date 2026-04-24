import React, { useRef } from 'react';
import { Upload } from 'lucide-react';
import { useGraphStore } from '../store/useGraphStore';

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB

const FileUpload: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { setData, setLoading, isLoading } = useGraphStore();

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      alert('File is too large. Please select a file smaller than 100MB.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setLoading(true);
    try {
      const text = await file.text();
      
      // Use Web Worker for parsing
      const worker = new Worker(new URL('../utils/graphWorker.ts', import.meta.url), {
        type: 'module'
      });

      worker.onmessage = (e) => {
        if (e.data.type === 'SUCCESS') {
          setData(e.data.data);
          setLoading(false);
          worker.terminate();
        } else {
          console.error('Worker error:', e.data.error);
          alert('Failed to parse the file. Please ensure it is a valid JSON graph.');
          setLoading(false);
          worker.terminate();
        }
      };

      worker.onerror = (err) => {
        console.error('Worker error:', err);
        alert('An error occurred while processing the graph.');
        setLoading(false);
        worker.terminate();
      };

      worker.postMessage(text);
    } catch (error) {
      console.error('Failed to read graph file:', error);
      alert('Failed to read the file.');
      setLoading(false);
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex items-center gap-ps-16">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".json"
        className="hidden"
      />
      <button
        disabled={isLoading}
        onClick={() => fileInputRef.current?.click()}
        className="flex items-center justify-center gap-3 px-6 h-[48px] bg-[#0070cc] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-[999px] font-[500] text-[18px] tracking-[0.4px] transition-all duration-[180ms] ease-in-out border-2 border-transparent hover:bg-[#1eaedb] hover:border-white hover:shadow-[0_0_0_2px_#0070cc] hover:scale-[1.2] origin-center z-10"
      >
        <Upload size={18} className="shrink-0" strokeWidth={2} />
        <span className="hidden sm:inline">Upload Archive</span>
      </button>
    </div>
  );
};

export default FileUpload;

