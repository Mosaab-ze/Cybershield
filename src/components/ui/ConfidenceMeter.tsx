import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

export function ConfidenceMeter({ value, label = 'Confidence' }: { value: number; label?: string }) {
  const color = value >= 85 ? 'bg-cyber-green' : value >= 60 ? 'bg-cyber-amber' : 'bg-cyber-danger';

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-slate-400">{label}</span>
        <span className="font-medium text-white">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className={cn('h-full rounded-full', color)}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
