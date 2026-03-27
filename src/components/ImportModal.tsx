import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ReadingData } from '../App';

interface ImportModalProps {
  onClose: () => void;
  onImport: (data: ReadingData) => void;
}

export default function ImportModal({ onClose, onImport }: ImportModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (file: File) => {
    if (!file) return;
    
    // We only process text or markdown files realistically for this mock, but dummy extract PDF/DOCX
    if (file.type === "text/plain" || file.name.endsWith(".txt") || file.name.endsWith(".md")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        if (text) {
          setInputText(text);
        }
      };
      reader.readAsText(file);
    } else if (file.name.endsWith(".pdf") || file.name.endsWith(".docx") || file.type === "application/pdf") {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setInputText(`(Mock Extracted Content from ${file.name})\n\nNeuroplasticity, also known as neural plasticity, or brain plasticity, is the fundamental biological process through which neural networks in the human encephalon undergo structural and functional modifications in response to extrinsic stimuli or intrinsic cognitive shifts.\n\nThe human prefrontal cortex (PFC) serves as the primary hub for executive function. When processing complex academic texts from files like this one, the brain must balance intrinsic cognitive load with extraneous stimuli. Research indicates that individuals with variations in the DRD4 gene exhibit distinct patterns of dopaminergic regulation during sustained focus tasks.\n\nActive reading strategies, such as the SQ3R method, leverage the neuroplastic nature of the hippocampus to encode information into long-term memory.\n\nNote: For this interface, this text acts as a placeholder for the actual contents of your document.`);
      }, 1200);
    } else {
      alert("Please upload a .txt, .md, .pdf, or .docx file!");
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleProcess = () => {
    if (!inputText.trim()) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);

      const sentences = inputText
        .replace(/([.?!])\s*(?=[A-Z])/g, "$1|")
        .split("|")
        .filter(s => s.trim().length > 0);
        
      if (sentences.length === 0) {
        sentences.push(inputText);
      }

      const extremeChunks = sentences.map(s => s.trim());

      const simplifiedChunks = extremeChunks.map(s => {
        // Mock simplification 
        return "✨ AI Simplified: " + (s.length > 80 ? s.substring(0, 80) + "..." : s);
      });
      
      const newData: ReadingData = {
        title: "Imported Document",
        originalText: inputText,
        simplifiedChunks: simplifiedChunks,
        extremeChunks: extremeChunks
      };

      setTimeout(() => {
        onImport(newData);
      }, 1500);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative z-20 w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col"
      >
        <header className="flex items-center justify-between px-8 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg text-primary">
              <span className="material-symbols-outlined text-2xl">cloud_upload</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">Import Knowledge</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>
        
        <div className="p-8 space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-slate-900">Add to Library</h1>
            <p className="text-slate-500">Expand your AI's expertise with new documents</p>
          </div>
          
          <div 
            className={`rounded-xl p-12 flex flex-col items-center justify-center gap-6 border-2 border-dashed transition-all cursor-pointer group ${isDragging ? 'bg-primary/5 border-primary shadow-inner scale-[1.02]' : 'bg-slate-50 border-slate-200 hover:border-primary/50'}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-5xl">picture_as_pdf</span>
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-xl font-bold text-slate-800">Drop Zone</h3>
              <p className="text-slate-600 text-sm max-w-xs mx-auto">Paste complex text or upload a paper (.pdf, .docx, .txt)</p>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept=".txt,.md,.pdf,.docx,application/pdf"
              onChange={(e) => {
                if (e.target.files && e.target.files.length > 0) {
                  handleFileUpload(e.target.files[0]);
                }
              }}
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="mt-2 flex items-center gap-2 bg-white border border-slate-200 px-6 py-2.5 rounded-lg font-bold text-sm text-slate-700 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="material-symbols-outlined text-lg">attach_file</span>
              Select Files
            </button>
          </div>
          
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-slate-700 ml-1">Paste text content</label>
            <div className="bg-slate-50 rounded-xl p-1 border border-slate-200">
              <textarea 
                className="w-full min-h-[160px] bg-transparent border-none focus:ring-0 p-4 text-slate-800 placeholder:text-slate-400 resize-none outline-none" 
                placeholder="Paste your complex text here..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              ></textarea>
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            {isSuccess ? (
              <div className="w-full bg-green-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-green-500/30">
                <span className="material-symbols-outlined text-2xl">check_circle</span>
                <span>Successfully Imported!</span>
              </div>
            ) : (
              <button 
                onClick={handleProcess}
                disabled={isProcessing}
                className={`w-full text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-3 transition-all ${isProcessing ? 'bg-primary/70 cursor-not-allowed shadow-none' : 'bg-primary hover:bg-primary/90 shadow-primary/30 active:scale-[0.98]'}`}
              >
                {isProcessing ? (
                  <>
                    <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Processing with AI...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined">psychology</span>
                    <span>Process with AI</span>
                  </>
                )}
              </button>
            )}
            <p className="text-center text-xs text-slate-400">
              Supported formats: .pdf, .txt, .md, .docx (Max 50MB)
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
