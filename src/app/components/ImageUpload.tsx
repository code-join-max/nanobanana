"use client";

import { useState, useCallback } from "react";
import { Upload, X, ImageIcon, Sparkles } from "lucide-react";

interface ImageUploadProps {
  onImageUpload?: (file: File) => void;
}

export default function ImageUpload({ onImageUpload }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  }, []);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
      setIsProcessing(true);
      
      // Simulate AI processing
      setTimeout(() => {
        setIsProcessing(false);
      }, 2000);
    };
    reader.readAsDataURL(file);
    
    if (onImageUpload) {
      onImageUpload(file);
    }
  };

  const clearImage = () => {
    setUploadedImage(null);
    setIsProcessing(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {!uploadedImage ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300
            ${isDragging 
              ? "border-yellow-400 bg-yellow-400/10" 
              : "border-zinc-700 bg-zinc-900/50 hover:border-zinc-600 hover:bg-zinc-900"
            }
          `}
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center">
              <Upload className="w-8 h-8 text-zinc-950" />
            </div>
            <div>
              <p className="text-lg font-medium text-white">
                Drop your image here, or{" "}
                <span className="text-yellow-400 hover:text-yellow-300">browse</span>
              </p>
              <p className="text-sm text-zinc-500 mt-2">
                Supports JPG, PNG, WebP up to 10MB
              </p>
            </div>
          </div>
          
          {/* Decorative bananas */}
          <div className="absolute -top-3 -right-3 w-8 h-8 text-yellow-400/30 rotate-12">
            🍌
          </div>
          <div className="absolute -bottom-2 -left-2 w-6 h-6 text-yellow-400/20 -rotate-12">
            🍌
          </div>
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800">
          <div className="relative aspect-video">
            <img
              src={uploadedImage}
              alt="Uploaded"
              className="w-full h-full object-cover"
            />
            
            {isProcessing && (
              <div className="absolute inset-0 bg-zinc-950/80 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center animate-pulse">
                    <Sparkles className="w-8 h-8 text-zinc-950" />
                  </div>
                  <p className="mt-4 text-white font-medium">AI is processing your image... 🍌</p>
                </div>
              </div>
            )}
          </div>
          
          <button
            onClick={clearImage}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-zinc-950/80 hover:bg-zinc-900 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-white" />
          </button>
          
          {!isProcessing && (
            <div className="p-4 bg-zinc-900 border-t border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-400/20 to-amber-500/20 flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-yellow-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">Image ready for editing</p>
                  <p className="text-xs text-zinc-500">Describe what you want to change</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
