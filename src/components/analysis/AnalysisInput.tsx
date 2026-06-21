import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DropZone } from '@/components/ui/DropZone';

interface AnalysisInputProps {
  title: string;
  description: string;
  input: string;
  onInputChange: (value: string) => void;
  onSubmit: () => void;
  loading: boolean;
  submitLabel: string;
  placeholder: string;
  examples?: string[];
  showDropZone?: boolean;
  minRows?: string;
}

export function AnalysisInput({
  title,
  description,
  input,
  onInputChange,
  onSubmit,
  loading,
  submitLabel,
  placeholder,
  examples = [],
  showDropZone = false,
  minRows = 'min-h-32',
}: AnalysisInputProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-white">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">{description}</p>
      </div>

      <Card className="p-5">
        {showDropZone ? (
          <DropZone
            onFile={(content, fileName) => onInputChange(`${fileName}\n\n${content}`)}
            label="Drag & drop incident file"
            hint="Supports .txt, .log, .csv, .json, .eml"
          />
        ) : null}

        <textarea
          className={`cyber-input mt-4 resize-y ${minRows}`}
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder={placeholder}
        />

        {examples.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {examples.map((example) => (
              <button
                key={example}
                type="button"
                className="cyber-button-secondary max-w-full truncate px-3 py-2 text-xs"
                onClick={() => onInputChange(example)}
              >
                {example.length > 48 ? `${example.slice(0, 48)}…` : example}
              </button>
            ))}
          </div>
        ) : null}

        <div className="mt-4 flex gap-3">
          <Button onClick={onSubmit} disabled={loading || !input.trim()}>
            {loading ? 'Analyzing…' : submitLabel}
          </Button>
        </div>
      </Card>
    </div>
  );
}
