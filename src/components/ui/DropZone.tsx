import { useCallback, useState } from 'react';
import { Upload } from 'lucide-react';
import { cn } from '@/lib/cn';

interface DropZoneProps {
  onFile: (content: string, fileName: string) => void;
  accept?: string;
  label?: string;
  hint?: string;
  className?: string;
}

export function DropZone({ onFile, accept = '.txt,.log,.csv,.json,.eml', label = 'Drop file here', hint = 'or click to browse', className }: DropZoneProps) {
  const [dragging, setDragging] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = () => onFile(String(reader.result ?? ''), file.name);
      reader.readAsText(file);
    },
    [onFile],
  );

  return (
    <label
      className={cn(
        'flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 transition',
        dragging ? 'border-cyber-blue bg-cyber-blue/10' : 'border-white/15 bg-white/[0.02] hover:border-cyber-blue/40 hover:bg-white/[0.04]',
        className,
      )}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
      }}
    >
      <Upload className="mb-3 h-8 w-8 text-cyber-blue" />
      <p className="text-sm font-medium text-white">{label}</p>
      <p className="mt-1 text-xs text-slate-400">{hint}</p>
      <input
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
    </label>
  );
}
