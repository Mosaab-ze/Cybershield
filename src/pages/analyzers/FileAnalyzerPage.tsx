import { useState } from 'react';
import { analyzeFile } from '@/services/mockApi';
import { AnalysisInput } from '@/components/analysis/AnalysisInput';
import { ResultPanel } from '@/components/analysis/ResultPanel';
import type { AnalysisRecord } from '@/types';

export function FileAnalyzerPage() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<AnalysisRecord | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    const res = await analyzeFile(input);
    setResult(res);
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <AnalysisInput
        title="Incident Files"
        description="Analyze incident artifacts, text files, and evidence documents for embedded threats and suspicious references."
        input={input}
        onInputChange={setInput}
        onSubmit={submit}
        loading={loading}
        submitLabel="Analyze File"
        placeholder="Upload or paste file content for analysis"
        showDropZone
        minRows="min-h-28"
      />
      {result && <ResultPanel result={result} />}
    </div>
  );
}