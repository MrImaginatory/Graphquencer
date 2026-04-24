import React, { useRef } from 'react';
import { Upload } from 'lucide-react';
import { useGraphStore } from '../store/useGraphStore';

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB

const FileUpload: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { setData, setLoading } = useGraphStore();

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
    <div className="flex items-center gap-2">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".json"
        className="hidden"
      />
      <button
        disabled={useGraphStore.getState().isLoading}
        onClick={() => fileInputRef.current?.click()}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-all shadow-lg shadow-blue-900/20 active:scale-95"
      >
        <Upload size={18} />
        <span className="hidden sm:inline">Upload Graph</span>
      </button>
    </div>
  );
};

export default FileUpload;
