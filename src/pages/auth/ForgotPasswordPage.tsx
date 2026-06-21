import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';

export function ForgotPasswordPage() {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('analyst@cybershield.enterprise');
  const [status, setStatus] = useState('');

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    await forgotPassword(email);
    setStatus('Reset instructions have been queued for delivery.');
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="mb-2 block text-sm text-slate-300">Email</label>
        <input className="cyber-input" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      {status ? <p className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">{status}</p> : null}
      <Button className="w-full" type="submit">Send reset link</Button>
      <p className="text-center text-sm text-slate-400">
        Back to <Link className="text-cyber-300 hover:text-white" to="/login">Login</Link>
      </p>
    </form>
  );
}
