import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card } from '@/components/ui/Card';
import { analysisVolume } from '@/data/mockData';

export function AnalysisVolumeChart() {
  return (
    <Card className="p-5">
      <h3 className="text-lg font-semibold text-white">Analysis Volume</h3>
      <p className="mt-1 text-sm text-slate-400">Volume across the operational day</p>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={analysisVolume}>
            <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
            <XAxis dataKey="hour" tick={{ fill: '#9DA9C8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#9DA9C8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: '#0D1628', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '12px' }} />
            <Bar dataKey="volume" fill="#3DDCFF" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
