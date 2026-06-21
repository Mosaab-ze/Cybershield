import { motion } from 'framer-motion';
import { BellRing, Bot, Newspaper, ChevronRight } from 'lucide-react';
import { aiRecommendations, notifications, securityNews } from '@/data/mockData';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import type { Severity } from '@/types';

const severityStyles: Record<Severity, string> = {
  low: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300',
  medium: 'border-amber-500/20 bg-amber-500/10 text-amber-300',
  high: 'border-orange-500/20 bg-orange-500/10 text-orange-300',
  critical: 'border-red-500/20 bg-red-500/10 text-red-300',
};

export function RightPanel() {
  return (
    <div className="sticky top-24 space-y-4">
      <Card className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <BellRing className="h-4 w-4 text-cyber-danger" />
            Live Alerts
          </div>
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-danger opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyber-danger" />
          </span>
        </div>
        <div className="space-y-2">
          {notifications.map((alert, i) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-white">{alert.title}</p>
                <Badge className={severityStyles[alert.severity]}>{alert.severity}</Badge>
              </div>
              <p className="mt-1 text-xs leading-5 text-slate-400">{alert.message}</p>
              <p className="mt-2 text-[11px] text-slate-500">{alert.time}</p>
            </motion.div>
          ))}
        </div>
      </Card>

      <Card className="p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
          <Bot className="h-4 w-4 text-cyber-blue" />
          AI Recommendations
        </div>
        <div className="space-y-2">
          {aiRecommendations.map((rec) => (
            <button
              key={rec.id}
              type="button"
              className="group w-full rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left transition hover:border-cyber-blue/30 hover:bg-cyber-blue/5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-white">{rec.title}</p>
                <ChevronRight className="h-4 w-4 text-slate-500 transition group-hover:text-cyber-blue" />
              </div>
              <p className="mt-1 text-xs text-slate-400">{rec.action}</p>
              <Badge className="mt-2 border-cyber-blue/20 bg-cyber-blue/10 text-cyber-text">{rec.priority}</Badge>
            </button>
          ))}
        </div>
      </Card>

      <Card className="p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
          <Newspaper className="h-4 w-4 text-cyber-cyan" />
          Security News
        </div>
        <div className="space-y-2">
          {securityNews.map((item) => (
            <div key={item.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <p className="text-sm font-medium text-white">{item.title}</p>
              <p className="mt-1 text-xs leading-5 text-slate-400">{item.summary}</p>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                <span>{item.source}</span>
                <span>{item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
