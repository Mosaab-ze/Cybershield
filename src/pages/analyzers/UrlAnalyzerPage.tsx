import { useState } from 'react';
import { analyzeUrl } from '@/services/mockApi';
import { AnalysisInput } from '@/components/analysis/AnalysisInput';
import { ResultPanel } from '@/components/analysis/ResultPanel';
import type { UrlAnalysisResult, AnalysisRecord } from '@/types';
import { Globe, AlertTriangle, Lock, Link2 } from 'lucide-react';

export function UrlAnalyzerPage() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<UrlAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    const analysis = await analyzeUrl(input);
    setResult(analysis);
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <AnalysisInput
        title="URL Analysis"
        description="Submit suspicious URLs for AI-powered threat scoring, phishing detection, and attack classification."
        input={input}
        onInputChange={setInput}
        onSubmit={submit}
        loading={loading}
        submitLabel="Analyze URL"
        placeholder="Paste a suspicious URL or domain"
        examples={[
          'https://login-secure.example',
          'https://verify-account.example',
          'http://192.168.1.1/admin',
          'http://bit.ly/3x9Ab2',
          'https://secure-login.suspicious-domain.xyz/wallet/verify',
        ]}
      />

      {result && (
        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-slate-400">
                <Globe className="h-4 w-4" />
                Domain
              </div>
              <p className="mt-2 font-mono text-sm text-white break-all">{result.domain ?? '—'}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-slate-400">
                <Lock className="h-4 w-4" />
                Protocol
              </div>
              <p className="mt-2 text-sm text-white">{result.protocol ?? '—'}</p>
              {result.hasHttps ? (
                <p className="text-xs text-emerald-400">HTTPS encrypted</p>
              ) : (
                <p className="text-xs text-red-400">No encryption (HTTP)</p>
              )}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-slate-400">
                <Link2 className="h-4 w-4" />
                URL Structure
              </div>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                <span className={`rounded-full px-2 py-1 ${result.hasUrlShortener ? 'border-red-500/20 bg-red-500/10 text-red-300' : 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300'}`}>
                  {result.hasUrlShortener ? 'Shortener' : 'Direct'}
                </span>
                <span className={`rounded-full px-2 py-1 ${result.hasSuspiciousTld ? 'border-red-500/20 bg-red-500/10 text-red-300' : 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300'}`}>
                  TLD {result.hasSuspiciousTld ? 'Suspicious' : 'Safe'}
                </span>
                <span className={`rounded-full px-2 py-1 ${result.hasIpAddress ? 'border-red-500/20 bg-red-500/10 text-red-300' : 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300'}`}>
                  {result.hasIpAddress ? 'IP Address' : 'Domain'}
                </span>
              </div>
            </div>
          </div>

          {result.suspiciousKeywords && result.suspiciousKeywords.length > 0 && (
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
              <div className="flex items-center gap-2 text-amber-400">
                <AlertTriangle className="h-4 w-4" />
                Suspicious keywords detected
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {result.suspiciousKeywords.map((kw) => (
                  <span key={kw} className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs text-amber-300">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs text-slate-500">URL Length</p>
              <p className="mt-1 text-xl font-semibold text-white">{result.urlLength ?? input.length}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs text-slate-500">Path Length</p>
              <p className="mt-1 text-xl font-semibold text-white">{result.pathLength ?? 0}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs text-slate-500">Double Slash</p>
              <p className={`mt-1 text-xl font-semibold ${result.hasDoubleSlash ? 'text-red-400' : 'text-emerald-400'}`}>
                {result.hasDoubleSlash ? 'Detected' : 'Clean'}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs text-slate-500">Subdomain Depth</p>
              <p className={`mt-1 text-xl font-semibold ${(result.domain.match(/\./g)?.length || 0) > 3 ? 'text-amber-400' : 'text-emerald-400'}`}>
                {(result.domain.match(/\./g)?.length || 0)} levels
              </p>
            </div>
          </div>

          <ResultPanel result={result as AnalysisRecord} />
        </div>
      )}
    </div>
  );
}
