import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState('Alex Morgan');
  const [email, setEmail] = useState('alex.morgan@cybershield.enterprise');
  const [password, setPassword] = useState('SecureP@ss123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="mb-2 block text-sm text-slate-300">Name</label>
        <input className="cyber-input" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label className="mb-2 block text-sm text-slate-300">Email</label>
        <input className="cyber-input" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label className="mb-2 block text-sm text-slate-300">Password</label>
        <input className="cyber-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      {error ? <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p> : null}
      <Button className="w-full" type="submit" disabled={loading}>{loading ? 'Creating account...' : 'Register'}</Button>
      <p className="text-center text-sm text-slate-400">
        Already have an account? <Link className="text-cyber-300 hover:text-white" to="/login">Sign in</Link>
      </p>
    </form>
  );
}
