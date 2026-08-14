import React, { useState } from 'react';
import { UploadCloud, File, X } from 'lucide-react';

interface FileDropzoneProps {
  onFileSelect?: (files: File[]) => void;
  accept?: string;
  maxFiles?: number;
}

export const FileDropzone: React.FC<FileDropzoneProps> = ({
  onFileSelect,
  accept = '*/*',
}) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const fileArray = Array.from(files);
    setSelectedFiles((prev) => [...prev, ...fileArray]);
    if (onFileSelect) onFileSelect(fileArray);
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3 w-full font-sans text-xs">
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer ${
          isDragging
            ? 'border-accent bg-accent-subtle'
            : 'border-border bg-elevated/30 hover:bg-elevated/60'
        }`}
      >
        <input
          type="file"
          accept={accept}
          multiple
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
          id="file-upload-input"
        />
        <label htmlFor="file-upload-input" className="cursor-pointer space-y-2 block">
          <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto border border-accent/20">
            <UploadCloud className="w-5 h-5" />
          </div>
          <p className="font-semibold text-primary">
            Click to upload <span className="font-normal text-secondary">or drag and drop</span>
          </p>
          <p className="text-[11px] text-muted font-mono">SVG, PNG, JPG, PDF or JSON (max. 10MB)</p>
        </label>
      </div>

      {selectedFiles.length > 0 && (
        <div className="space-y-2">
          {selectedFiles.map((file, idx) => (
            <div key={idx} className="flex items-center justify-between p-2.5 bg-surface border border-border rounded-xl font-mono text-xs">
              <div className="flex items-center gap-2 overflow-hidden">
                <File className="w-4 h-4 text-accent shrink-0" />
                <span className="truncate text-primary font-medium">{file.name}</span>
                <span className="text-[10px] text-muted">({(file.size / 1024).toFixed(1)} KB)</span>
              </div>
              <button onClick={() => removeFile(idx)} className="text-secondary hover:text-error p-1">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
