'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, Shield, X } from 'lucide-react';

interface CVUploadProps {
  onUpload: (file: File) => void;
}

export default function CVUpload({ onUpload }: CVUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'application/pdf' || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')) {
      setSelectedFile(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    // Simulate upload progress
    await new Promise(resolve => setTimeout(resolve, 1500));
    onUpload(selectedFile);
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-2xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Upload Your CV
          </h2>
          <p className="text-xl text-[var(--text-muted)]">
            Let's analyze your current skills and experience
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Upload Area */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => !selectedFile && fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-2xl p-12 transition-all cursor-pointer ${
              isDragging
                ? 'border-[var(--primary)] bg-indigo-500/10'
                : 'border-[var(--border)] hover:border-[var(--primary)]/50'
            } ${selectedFile ? 'bg-gradient-card' : ''}`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx"
              onChange={handleFileSelect}
              className="hidden"
            />

            {!selectedFile ? (
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
                  <Upload className="w-8 h-8" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">
                    Drag and drop your CV here
                  </h3>
                  <p className="text-[var(--text-muted)] mb-4">
                    or click to browse
                  </p>
                  <p className="text-sm text-[var(--text-muted)]">
                    Supports PDF and DOCX files (Max 5MB)
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[var(--primary)] flex items-center justify-center">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{selectedFile.name}</h4>
                    <p className="text-sm text-[var(--text-muted)]">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFile(null);
                  }}
                  className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-red-400" />
                </button>
              </div>
            )}
          </div>

          {/* Privacy Notice */}
          <div className="mt-6 flex items-start gap-3 p-4 bg-gradient-card border border-[var(--border)] rounded-lg">
            <Shield className="w-5 h-5 text-[var(--accent)] mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-sm mb-1">Your Privacy Matters</h4>
              <p className="text-sm text-[var(--text-muted)]">
                Your CV is analyzed securely using AI. We don't store your personal information
                or share it with third parties. Your data is processed in real-time and discarded after analysis.
              </p>
            </div>
          </div>

          {/* Upload Button */}
          {selectedFile && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={handleUpload}
              disabled={isUploading}
              className="w-full mt-6 px-8 py-4 bg-gradient-primary rounded-lg font-semibold text-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/30"
            >
              {isUploading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Processing...
                </span>
              ) : (
                'Continue to Role Selection'
              )}
            </motion.button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
