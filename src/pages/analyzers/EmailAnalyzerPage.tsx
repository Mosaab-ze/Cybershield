import { useState } from 'react';
import { analyzeEmail } from '@/services/mockApi';
import { AnalysisInput } from '@/components/analysis/AnalysisInput';
import { ResultPanel } from '@/components/analysis/ResultPanel';
import type { AnalysisRecord } from '@/types';

export function EmailAnalyzerPage() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<AnalysisRecord | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    const res = await analyzeEmail(input);
    setResult(res);
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <AnalysisInput
        title="Email Analysis"
        description="Analyze email content for phishing indicators, social engineering patterns, and credential harvest attempts."
        input={input}
        onInputChange={setInput}
        onSubmit={submit}
        loading={loading}
        submitLabel="Analyze Email"
        placeholder="Paste email headers and body content"
        minRows="min-h-40"
        examples={['Subject: Urgent wire transfer approval', 'Subject: Your account will be suspended']}
      />
      {result && <ResultPanel result={result} />}
    </div>
  );
}
