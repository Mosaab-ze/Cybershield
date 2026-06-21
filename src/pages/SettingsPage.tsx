import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-white">Settings</h1>
        <p className="mt-2 text-sm text-slate-400">User preferences, API key management, notifications, and theme controls.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="p-5">
          <h2 className="text-lg font-semibold text-white">User Settings</h2>
          <div className="mt-4 space-y-4">
            <input className="cyber-input" placeholder="Display name" defaultValue="Alex Morgan" />
            <input className="cyber-input" placeholder="Team" defaultValue="Blue Team Operations" />
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="text-lg font-semibold text-white">API Keys</h2>
          <div className="mt-4 space-y-3">
            {['OpenAI Model Key', 'SIEM Integration Key', 'Threat Intel API Key'].map((item) => (
              <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <span className="text-sm text-slate-300">{item}</span>
                <Badge className="border-emerald-500/20 bg-emerald-500/10 text-emerald-300">Stored</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="p-5">
          <h2 className="text-lg font-semibold text-white">Notifications</h2>
          <label className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
            Critical alert emails
            <input type="checkbox" defaultChecked />
          </label>
          <label className="mt-3 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
            AI insight push notifications
            <input type="checkbox" defaultChecked />
          </label>
        </Card>

        <Card className="p-5">
          <h2 className="text-lg font-semibold text-white">Theme</h2>
          <p className="mt-2 text-sm text-slate-400">Dark SOC theme enabled by default with enterprise-grade contrast.</p>
          <div className="mt-4 rounded-2xl border border-white/10 bg-cyber-950 p-4 text-sm text-cyber-text">Dark mode, electric accents, and glass panels are active.</div>
        </Card>
      </div>
    </div>
  );
}
