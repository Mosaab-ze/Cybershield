import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { threatIntelSummary } from '@/data/mockData';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export function ThreatIntelPanel() {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-cyber-cyan">
            <Sparkles className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">AI Threat Intelligence</span>
          </div>
          <h3 className="mt-2 text-lg font-semibold text-white">{threatIntelSummary.headline}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{threatIntelSummary.summary}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {threatIntelSummary.emergingThreats.map((threat, i) => (
          <motion.div key={threat} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}>
            <Badge className="border-cyber-amber/20 bg-cyber-amber/10 text-cyber-amber">{threat}</Badge>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
