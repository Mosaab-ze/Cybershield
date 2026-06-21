import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('analyst@cybershield.enterprise');
  const [password, setPassword] = useState('P@ssw0rd!');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="mb-2 block text-sm text-slate-300">Email</label>
        <input className="cyber-input" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label className="mb-2 block text-sm text-slate-300">Password</label>
        <input className="cyber-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      {error ? <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p> : null}
      <Button className="w-full" type="submit" disabled={loading}>{loading ? 'Authenticating...' : 'Login'}</Button>
      <p className="text-center text-sm text-slate-400">
        New here? <Link className="text-cyber-300 hover:text-white" to="/register">Create an account</Link>
      </p>
    </form>
  );
}
