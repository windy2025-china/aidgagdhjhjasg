import React, { useCallback, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  selectedFile: File | null;
  previewUrl: string | null;
  onFileSelect: (file: File) => void;
  onClear: () => void;
  disabled?: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ selectedFile, previewUrl, onFileSelect, onClear, disabled }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      validateAndSelect(files[0]);
    }
  }, [disabled]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSelect(e.target.files[0]);
    }
  };

  const validateAndSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('请选择一张图片文件');
      return;
    }
    // Optional: Check size (e.g., limit to 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('文件过大。请选择小于 5MB 的图片。');
      return;
    }
    onFileSelect(file);
  };

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="bg-brand-500 w-1 h-6 rounded-full inline-block"></span>
        上传图片
      </h3>

      {!previewUrl ? (
        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => !disabled && fileInputRef.current?.click()}
          className={`
            border-2 border-dashed rounded-2xl h-64 flex flex-col items-center justify-center text-center p-6 transition-all cursor-pointer
            ${disabled ? 'opacity-50 cursor-not-allowed border-dark-700 bg-dark-800' : 'border-dark-600 bg-dark-800/50 hover:bg-dark-800 hover:border-brand-500/50'}
          `}
        >
          <div className="bg-dark-700 p-4 rounded-full mb-4">
             <Upload className="w-8 h-8 text-brand-400" />
          </div>
          <p className="text-slate-300 font-medium mb-1">点击或将图片拖拽至此</p>
          <p className="text-slate-500 text-sm">支持 JPG, PNG, WEBP (最大 5MB)</p>
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleFileInput}
            disabled={disabled}
          />
        </div>
      ) : (
        <div className="relative group rounded-2xl overflow-hidden border border-dark-600 bg-dark-900 h-64 flex items-center justify-center">
            <img 
                src={previewUrl} 
                alt="Original" 
                className="max-h-full max-w-full object-contain"
            />
            
            <div className="absolute top-2 right-2 flex gap-2">
                <button
                    onClick={onClear}
                    disabled={disabled}
                    className="p-2 bg-black/60 hover:bg-red-500/80 text-white rounded-full backdrop-blur-sm transition-colors"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-xs text-slate-300 truncate flex items-center gap-2">
                   <ImageIcon className="w-3 h-3" />
                   {selectedFile?.name}
                </p>
            </div>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;