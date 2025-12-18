import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import StyleSelector from './components/StyleSelector';
import ResultViewer from './components/ResultViewer';
import { ArtStyle, GenerationState } from './types';
import { STYLES } from './constants';
import { transformImage } from './services/geminiService';
import { Wand2 } from 'lucide-react';

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<ArtStyle>(ArtStyle.Painting);
  
  const [generationState, setGenerationState] = useState<GenerationState>({
    isLoading: false,
    error: null,
    resultImage: null,
  });

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    // Reset previous result when new file is uploaded
    setGenerationState(prev => ({ ...prev, resultImage: null, error: null }));
  };

  const handleClearFile = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setGenerationState({ isLoading: false, error: null, resultImage: null });
  };

  const handleGenerate = async () => {
    if (!selectedFile) return;

    const styleConfig = STYLES.find(s => s.id === selectedStyle);
    if (!styleConfig) return;

    setGenerationState({ isLoading: true, error: null, resultImage: null });

    try {
      const resultBase64 = await transformImage(selectedFile, styleConfig);
      setGenerationState({
        isLoading: false,
        error: null,
        resultImage: resultBase64
      });
    } catch (err: any) {
      setGenerationState({
        isLoading: false,
        error: err.message || "生成图片失败，请重试。",
        resultImage: null
      });
    }
  };

  const selectedStyleConfig = STYLES.find(s => s.id === selectedStyle);

  return (
    <div className="min-h-screen bg-dark-950 text-slate-200 selection:bg-brand-500/30">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 h-full">
          
          {/* LEFT COLUMN: Controls */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="space-y-8 animate-fade-in">
                
                {/* 1. Upload */}
                <section>
                    <ImageUploader 
                        selectedFile={selectedFile}
                        previewUrl={previewUrl}
                        onFileSelect={handleFileSelect}
                        onClear={handleClearFile}
                        disabled={generationState.isLoading}
                    />
                </section>

                {/* 2. Style Select */}
                <section>
                    <StyleSelector 
                        selectedStyle={selectedStyle} 
                        onSelect={setSelectedStyle} 
                        disabled={generationState.isLoading}
                    />
                </section>

                {/* 3. Action Button (Sticky on mobile) */}
                <div className="sticky bottom-6 z-40">
                    <button
                        onClick={handleGenerate}
                        disabled={!selectedFile || generationState.isLoading}
                        className={`
                            w-full flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-lg shadow-xl backdrop-blur-md transition-all
                            ${!selectedFile || generationState.isLoading 
                                ? 'bg-dark-700 text-slate-500 cursor-not-allowed border border-dark-600' 
                                : 'bg-gradient-to-r from-brand-500 to-blue-600 text-white hover:shadow-[0_0_20px_rgba(20,184,166,0.4)] hover:scale-[1.02] active:scale-[0.98] border border-transparent'}
                        `}
                    >
                        {generationState.isLoading ? (
                            '处理中...'
                        ) : (
                            <>
                                <Wand2 className="w-6 h-6" />
                                生成艺术作品
                            </>
                        )}
                    </button>
                    {!selectedFile && (
                        <p className="text-center text-xs text-slate-500 mt-2">请先上传图片以开始</p>
                    )}
                </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Results */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)]">
            <ResultViewer 
                isLoading={generationState.isLoading}
                resultImage={generationState.resultImage}
                error={generationState.error}
                selectedStyleName={selectedStyleConfig?.name || '未知'}
            />
          </div>

        </div>
      </main>
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-900/20 blur-[120px]" />
        <div className="absolute top-[30%] -right-[10%] w-[40%] h-[40%] rounded-full bg-blue-900/10 blur-[100px]" />
        <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[60%] rounded-full bg-purple-900/10 blur-[120px]" />
      </div>
    </div>
  );
}

export default App;