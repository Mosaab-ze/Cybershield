import { CheckCircle2, AlertTriangle, ShieldAlert, Tag, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ConfidenceMeter } from '@/components/ui/ConfidenceMeter';
import { attackClassifications } from '@/data/mockData';
import { AnalysisRecord, UrlAnalysisResult } from '@/types';

export function ResultPanel({ result }: { result: AnalysisRecord | UrlAnalysisResult }) {
  const severityStyles = {
    low: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300',
    medium: 'border-amber-500/20 bg-amber-500/10 text-amber-300',
    high: 'border-orange-500/20 bg-orange-500/10 text-orange-300',
    critical: 'border-red-500/20 bg-red-500/10 text-red-300',
  }[result.severity];

  const isUrlResult = (r: AnalysisRecord | UrlAnalysisResult): r is UrlAnalysisResult => {
    return 'domain' in r && 'hasHttps' in r;
  };

  const urlResult = isUrlResult(result) ? result : null;
  const classifications = attackClassifications[result.type] ?? ['Unknown Threat'];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-white">Analysis Result</h3>
            <p className="mt-1 text-sm text-slate-400">{result.title}</p>
          </div>
          <div className="flex items-center gap-2">
            {urlResult && (
              <span className={`rounded-lg border px-2 py-1 text-xs ${urlResult.isValidUrl ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300' : 'border-red-500/20 bg-red-500/10 text-red-300'}`}>
                {urlResult.isValidUrl ? 'SAFE TO VISIT' : 'UNSAFE — AVOID'}
              </span>
            )}
            <Badge className={severityStyles}>{result.severity.toUpperCase()}</Badge>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Tag className="h-4 w-4 text-slate-500" />
          {classifications.map((tag) => (
            <Badge key={tag} className="border-white/10 bg-white/5 text-slate-200">
              {tag}
            </Badge>
          ))}
        </div>

        {urlResult && (
          <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-slate-400">
              <Globe className="h-4 w-4" />
              URL: <span className="font-mono text-white break-all">{urlResult.domain}{urlResult.protocol !== 'https:' ? ` (${urlResult.protocol})` : ''}</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-400">
              This domain analysis is based on URL structure patterns, known phishing indicators, TLD reputation, HTTP/HTTPS protocol, and keyword analysis.
              {urlResult.hasSuspiciousKeywords && urlResult.suspiciousKeywords.length > 0 && (
                <> Phishing-related terms detected: <span className="text-amber-300">{urlResult.suspiciousKeywords.join(', ')}</span>.</>
              )}
            </p>
          </div>
        )}

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-slate-400">
              <ShieldAlert className="h-4 w-4" />
              Threat Score
            </div>
            <p className="mt-2 text-4xl font-semibold text-white">{result.riskScore}/100</p>
            {urlResult && urlResult.isValidUrl && <p className="text-xs text-emerald-400 mt-1">Safe to visit</p>}
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-slate-400">
              <AlertTriangle className="h-4 w-4" />
              Confidence
            </div>
            <p className="mt-2 text-4xl font-semibold text-white">{result.confidence}%</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-slate-400">
              <CheckCircle2 className="h-4 w-4" />
              Phishing Probability
            </div>
            <p className="mt-2 text-4xl font-semibold text-white">{result.phishingProbability ?? result.riskScore}%</p>
          </div>
        </div>

        <div className="mt-5">
          <ConfidenceMeter value={result.confidence} />
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <h4 className="font-medium text-white">AI Explanation</h4>
            <p className="mt-2 text-sm leading-6 text-slate-300">{result.summary}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <h4 className="font-medium text-white">Recommendations</h4>
            <ul className="mt-2 space-y-2 text-sm text-slate-300">
              {result.recommendations.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyber-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
