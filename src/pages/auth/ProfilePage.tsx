import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export function ProfilePage() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold text-white">User Profile</h1>
      <Card className="p-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm text-slate-400">Name</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{user.name}</h2>
            <p className="mt-1 text-slate-300">{user.email}</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Badge className="border-cyber-green/20 bg-cyber-green/10 text-cyber-green">{user.role}</Badge>
            <Badge className="border-cyber-blue/20 bg-cyber-blue/10 text-cyber-text">{user.team}</Badge>
          </div>
        </div>
      </Card>
    </div>
  );
}
