import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Card } from '@/components/ui/Card';
import { riskHistory } from '@/data/mockData';

export function RiskHistoryChart() {
  return (
    <Card className="p-5">
      <h3 className="text-lg font-semibold text-white">Threat Timeline</h3>
      <p className="mt-1 text-sm text-slate-400">Security posture changes over the last 7 days</p>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={riskHistory}>
            <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: '#9DA9C8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#9DA9C8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: '#0D1628', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '12px' }} />
            <Line type="monotone" dataKey="score" stroke="#2ED47A" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
