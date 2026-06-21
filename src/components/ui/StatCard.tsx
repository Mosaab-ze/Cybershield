import type { ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Card } from './Card';
import { cn } from '@/lib/cn';

export function StatCard({
  title,
  value,
  change,
  positive = true,
  icon,
}: {
  title: string;
  value: string;
  change: string;
  positive?: boolean;
  icon?: ReactNode;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <h3 className="mt-2 text-3xl font-semibold tracking-tight text-white">{value}</h3>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-cyber-300">{icon}</div>
      </div>
      <div className={cn('mt-4 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium', positive ? 'bg-emerald-500/10 text-emerald-300' : 'bg-red-500/10 text-red-300')}>
        {positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
        {change}
      </div>
    </Card>
  );
}
