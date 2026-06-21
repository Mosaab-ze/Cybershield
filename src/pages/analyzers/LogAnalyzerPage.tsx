import { useState } from 'react';
import { analyzeLog } from '@/services/mockApi';
import { AnalysisInput } from '@/components/analysis/AnalysisInput';
import { ResultPanel } from '@/components/analysis/ResultPanel';
import type { AnalysisRecord } from '@/types';

export function LogAnalyzerPage() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<AnalysisRecord | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    const res = await analyzeLog(input);
    setResult(res);
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <AnalysisInput
        title="Log Analysis"
        description="Upload or paste security logs for pattern detection, brute-force identification, and anomaly classification."
        input={input}
        onInputChange={setInput}
        onSubmit={submit}
        loading={loading}
        submitLabel="Analyze Logs"
        placeholder="Paste log entries or upload a log file"
        showDropZone
        minRows="min-h-36"
      />
      {result && <ResultPanel result={result} />}
    </div>
  );
}
