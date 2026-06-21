import { Outlet, NavLink } from 'react-router-dom';
import { Shield, Lock, Sparkles } from 'lucide-react';

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-cyber-grid px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="cyber-panel-strong relative overflow-hidden p-8 lg:p-10">
          <div className="absolute inset-0 bg-cyber-aurora opacity-70" />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-cyber-300">
                <Shield className="h-3.5 w-3.5" /> Enterprise SOC Platform
              </div>
              <h1 className="mt-6 max-w-xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                AI CyberShield for analysts who need speed, clarity, and trust.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Login, analyze suspicious content, monitor live threats, and produce executive-grade reports in one controlled workspace.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ['JWT auth', 'Secure operator access'],
                ['SOC workflow', 'Triages with evidence'],
                ['AI-assisted', 'Actionable recommendations'],
              ].map(([title, subtitle]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                  <div className="flex items-center gap-2 text-cyber-300"><Sparkles className="h-4 w-4" />{title}</div>
                  <p className="mt-2 text-sm text-slate-300">{subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center">
          <div className="w-full max-w-md cyber-panel p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Secure portal</p>
                <h2 className="mt-1 text-2xl font-semibold text-white">AI CyberShield</h2>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-cyber-300">
                <Lock className="h-5 w-5" />
              </div>
            </div>
            <Outlet />
            <div className="mt-6 flex items-center justify-center gap-4 text-sm text-slate-400">
              <NavLink className="hover:text-white" to="/login">Login</NavLink>
              <NavLink className="hover:text-white" to="/register">Register</NavLink>
              <NavLink className="hover:text-white" to="/forgot-password">Reset</NavLink>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
