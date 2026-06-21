import { motion } from 'framer-motion';
import { RadialBar, RadialBarChart, ResponsiveContainer, PolarAngleAxis } from 'recharts';
import { Card } from '@/components/ui/Card';

const severityBreakdown = [
  { label: 'Critical', value: 4, color: '#FF5D5D' },
  { label: 'High', value: 12, color: '#FF8C42' },
  { label: 'Medium', value: 18, color: '#FFB547' },
  { label: 'Low', value: 24, color: '#2ED47A' },
];

export function RiskScoreChart({ score = 87 }: { score?: number }) {
  const data = [{ name: 'Security Score', value: score, fill: '#4DA3FF' }];
  const scoreColor = score >= 80 ? '#2ED47A' : score >= 60 ? '#FFB547' : '#FF5D5D';

  return (
    <Card className="p-5">
      <h3 className="text-lg font-semibold text-white">Global Security Score</h3>
      <p className="mt-1 text-sm text-slate-400">Animated risk posture gauge with severity breakdown</p>
      <div className="mt-4 h-56">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart innerRadius="72%" outerRadius="100%" data={data} startAngle={180} endAngle={0}>
            <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
            <RadialBar background dataKey="value" cornerRadius={999} fill={scoreColor} animationDuration={800} />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
      <motion.div
        className="-mt-16 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <p className="text-5xl font-semibold text-white">{score}</p>
        <p className="mt-1 text-sm text-slate-400">Score out of 100</p>
      </motion.div>
      <div className="mt-6 grid grid-cols-2 gap-2">
        {severityBreakdown.map((item) => (
          <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
              {item.label}
            </div>
            <p className="mt-1 text-lg font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
