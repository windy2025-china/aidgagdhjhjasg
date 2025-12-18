import React from 'react';
import { Download, Loader2, Sparkles, AlertCircle } from 'lucide-react';

interface ResultViewerProps {
  isLoading: boolean;
  resultImage: string | null;
  selectedStyleName: string;
  error: string | null;
}

const ResultViewer: React.FC<ResultViewerProps> = ({ isLoading, resultImage, selectedStyleName, error }) => {
  
  const handleDownload = () => {
    if (resultImage) {
      const link = document.createElement('a');
      link.href = resultImage;
      link.download = `artflow-${selectedStyleName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
       <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="bg-purple-500 w-1 h-6 rounded-full inline-block"></span>
        生成结果
      </h3>

      <div className={`
        flex-1 min-h-[400px] lg:min-h-[500px] rounded-2xl border border-dark-600 bg-dark-900/50 relative overflow-hidden flex items-center justify-center
        ${!resultImage && !isLoading ? 'border-dashed' : ''}
      `}>
        
        {/* Placeholder state */}
        {!resultImage && !isLoading && !error && (
            <div className="text-center p-8 max-w-md">
                <div className="w-20 h-20 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-6 text-dark-600">
                    <Sparkles className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-medium text-slate-300 mb-2">准备创作</h4>
                <p className="text-slate-500">
                    上传图片并选择一种风格，开始魔法般的变换。
                </p>
            </div>
        )}

        {/* Loading state */}
        {isLoading && (
            <div className="absolute inset-0 z-10 bg-dark-900/80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4">
                <Loader2 className="w-12 h-12 text-brand-500 animate-spin mb-4" />
                <h4 className="text-xl font-medium text-white mb-2 animate-pulse">正在绘制您的杰作...</h4>
                <p className="text-brand-300/80">正在应用 {selectedStyleName} 风格</p>
            </div>
        )}

        {/* Error state */}
        {error && (
             <div className="absolute inset-0 z-10 bg-dark-900/90 flex flex-col items-center justify-center text-center p-6">
                <div className="bg-red-500/20 p-4 rounded-full mb-4">
                    <AlertCircle className="w-10 h-10 text-red-400" />
                </div>
                <h4 className="text-lg font-medium text-red-200 mb-2">生成失败</h4>
                <p className="text-red-200/60 max-w-xs">{error}</p>
            </div>
        )}

        {/* Success Result state */}
        {resultImage && (
            <>
                <img 
                    src={resultImage} 
                    alt="Generated Art" 
                    className="w-full h-full object-contain bg-black/40"
                />
                <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4 px-6">
                     <button 
                        onClick={handleDownload}
                        className="flex items-center gap-2 bg-white text-dark-900 hover:bg-brand-50 px-6 py-3 rounded-xl font-semibold shadow-xl transition-all hover:scale-105 active:scale-95"
                     >
                        <Download className="w-5 h-5" />
                        下载作品
                     </button>
                </div>
            </>
        )}
      </div>
    </div>
  );
};

export default ResultViewer;