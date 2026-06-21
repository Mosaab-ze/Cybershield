import { Shield, LayoutDashboard, Globe2, Mail, TerminalSquare, FileText, FileSearch, Bot, ClipboardList, LogIn } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/cn';

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/url-analyzer', label: 'URL Analyzer', icon: Globe2 },
  { to: '/email-analyzer', label: 'Email Analyzer', icon: Mail },
  { to: '/log-analyzer', label: 'Log Analyzer', icon: FileSearch },
  { to: '/command-analyzer', label: 'Command Analyzer', icon: TerminalSquare },
  { to: '/file-analyzer', label: 'File Analyzer', icon: FileText },
  { to: '/assistant', label: 'AI Assistant', icon: Bot },
  { to: '/reports', label: 'Reports', icon: ClipboardList },
];

export function Sidebar() {
  return (
    <aside className="hidden w-[280px] flex-shrink-0 border-r border-white/10 bg-cyber-950/80 p-5 xl:flex xl:flex-col">
      <div className="mb-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="rounded-2xl bg-cyber-500/15 p-3 text-cyber-400">
          <Shield className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm text-slate-400">AI CyberShield</p>
          <h1 className="text-lg font-semibold text-white">Enterprise</h1>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition',
                isActive ? 'bg-cyber-500/15 text-cyber-300 ring-1 ring-cyber-500/30' : 'text-slate-300 hover:bg-white/5 hover:text-white',
              )
            }
          >
            <item.icon className="h-4.5 w-4.5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-br from-cyber-800 to-cyber-900 p-4">
        <div className="flex items-center gap-2 text-cyber-300">
          <LogIn className="h-4 w-4" />
          <span className="text-sm font-medium">Secure Session</span>
        </div>
        <p className="mt-2 text-sm text-slate-400">JWT-authenticated dashboard with analyst-grade telemetry and response workflows.</p>
      </div>
    </aside>
  );
}
