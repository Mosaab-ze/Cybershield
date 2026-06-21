import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card } from '@/components/ui/Card';
import { monthlyThreatTrend } from '@/data/mockData';

export function MonthlyThreatTrendChart() {
  return (
    <Card className="p-5">
      <h3 className="text-lg font-semibold text-white">Monthly Threat Trend</h3>
      <p className="mt-1 text-sm text-slate-400">Historical analysis activity and incident growth</p>
      <div className="mt-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthlyThreatTrend}>
            <defs>
              <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4DA3FF" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#4DA3FF" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: '#9DA9C8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#9DA9C8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: '#0D1628', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '12px' }} />
            <Area type="monotone" dataKey="threats" stroke="#4DA3FF" strokeWidth={2} fill="url(#trendFill)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
