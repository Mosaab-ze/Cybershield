import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { threatCategories } from '@/data/mockData';
import { Card } from '@/components/ui/Card';

export function ThreatDistributionChart() {
  return (
    <Card className="p-5">
      <h3 className="text-lg font-semibold text-white">Threat Distribution</h3>
      <p className="mt-1 text-sm text-slate-400">Most common detected attack categories</p>
      <div className="mt-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={threatCategories} dataKey="count" nameKey="name" innerRadius={64} outerRadius={108} paddingAngle={4}>
              {threatCategories.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ background: '#0D1628', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '12px', color: '#fff' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {threatCategories.map((item) => (
          <div key={item.name} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              {item.name}
            </div>
            <p className="mt-2 text-2xl font-semibold text-white">{item.count}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
