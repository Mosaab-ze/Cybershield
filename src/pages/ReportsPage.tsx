import { useMemo, useState } from 'react';
import { Download, FileJson, Search } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { analyses } from '@/data/mockData';
import { Badge } from '@/components/ui/Badge';

export function ReportsPage() {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => analyses.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()) || item.summary.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Reports</h1>
          <p className="mt-2 text-sm text-slate-400">Analysis history, filtering, search, and exportable incident reporting.</p>
        </div>
        <div className="flex gap-2">
          <button className="cyber-button-secondary"><Download className="h-4 w-4" /> Export PDF</button>
          <button className="cyber-button-secondary"><FileJson className="h-4 w-4" /> Export JSON</button>
        </div>
      </div>

      <Card className="p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-slate-500" />
          <input className="cyber-input pl-10" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search reports, threats, or summaries" />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {['All', 'Critical', 'High', 'Medium', 'Low'].map((item) => <Badge key={item} className="border-white/10 bg-white/5 text-slate-200">{item}</Badge>)}
        </div>
      </Card>

      <div className="grid gap-4">
        {filtered.map((report) => (
          <Card key={report.id} className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-white">{report.title}</h2>
                <p className="mt-1 text-sm text-slate-400">{report.summary}</p>
              </div>
              <Badge className="border-cyber-blue/20 bg-cyber-blue/10 text-cyber-text">{report.type.toUpperCase()}</Badge>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-slate-300">Risk score: {report.riskScore}</div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-slate-300">Severity: {report.severity}</div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-slate-300">Created: {report.createdAt}</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
