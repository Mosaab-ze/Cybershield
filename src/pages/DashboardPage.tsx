
import {
  Activity, AlertCircle, BellRing, Bot, ChevronRight, Cpu, FileSearch, Globe, Lock,
  Shield, ShieldAlert, TrendingUp, Users, Zap
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { getDashboardData, getSecurityNews } from '@/services/mockApi';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ThreatDistributionChart } from '@/components/charts/ThreatDistributionChart';
import { RiskScoreChart } from '@/components/charts/RiskScoreChart';
import { MonthlyThreatTrendChart } from '@/components/charts/MonthlyThreatTrendChart';
import { AnalysisVolumeChart } from '@/components/charts/AnalysisVolumeChart';
import { RiskHistoryChart } from '@/components/charts/RiskHistoryChart';
import { ThreatIntelPanel } from '@/components/dashboard/ThreatIntelPanel';
import { RightPanel } from '@/components/layout/RightPanel';
import { Badge } from '@/components/ui/Badge';
import { useEffect, useState } from 'react';
import type { SecurityNewsItem } from '@/types';

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

const newsItems = [
  {
    id: 'news-1',
    title: 'CISA Issues Critical Advisory on QR-Code Phishing Campaigns',
    summary: 'Attackers are embedding malicious QR codes in corporate email templates to bypass traditional filters. Organizations are advised to implement QR code detection in email gateways.',
    source: 'CISA Advisory',
    time: '2 hours ago',
    severity: 'critical',
    readTime: '4 min',
  },
  {
    id: 'news-2',
    title: 'Critical RCE Vulnerability Discovered in Edge Appliances',
    summary: 'Vendor has released emergency patch. Active exploitation observed in the wild targeting CISCO and Fortinet devices. Immediate patching required across enterprise networks.',
    source: 'Threat Intel Feed',
    time: '5 hours ago',
    severity: 'critical',
    readTime: '3 min',
  },
  {
    id: 'news-3',
    title: 'AI-Generated Phishing Lures Increase 34% This Quarter',
    summary: 'LLM-crafted emails are now bypassing traditional keyword-based filters. New detection models incorporating semantic analysis show 89% improvement in catching AI-generated threats.',
    source: 'CyberShield AI',
    time: '1 day ago',
    severity: 'high',
    readTime: '5 min',
  },
  {
    id: 'news-4',
    title: 'Ransomware Group Shifts to Supply Chain Attacks',
    summary: 'LockBit successor groups are targeting software build pipelines and CI/CD infrastructure. M&A due diligence now includes software supply chain risk assessments.',
    source: 'SANS ISC',
    time: '1 day ago',
    severity: 'high',
    readTime: '6 min',
  },
  {
    id: 'news-5',
    title: 'Zero-Day in Popular VPN Client Affects 2M Deployments',
    summary: 'Remote code execution via crafted VPN handshake packets. Vendor recommends immediate update. CyberShield detection rules deployed for all customers.',
    source: 'NVD',
    time: '2 days ago',
    severity: 'critical',
    readTime: '4 min',
  },
  {
    id: 'news-6',
    title: 'SOC Analyst Burnout: Industry Report Reveals 68% Overwork Rate',
    summary: 'Survey of 2,400 SOC professionals highlights automation as critical solution. Teams using AI-assisted triage report 40% reduction in alert fatigue.',
    source: 'Cybersecurity Insiders',
    time: '3 days ago',
    severity: 'medium',
    readTime: '7 min',
  },
];

const quickActions = [
  { icon: Globe, label: 'URL Analyzer', desc: 'Check suspicious links', href: '/url-analyzer', color: 'text-cyber-blue' },
  { icon: FileSearch, label: 'File Analyzer', desc: 'Scan artifacts', href: '/file-analyzer', color: 'text-cyber-green' },
  { icon: Shield, label: 'Threat Intel', desc: 'Latest feeds', href: '/dashboard', color: 'text-cyber-amber' },
  { icon: Bot, label: 'AI Assistant', desc: 'Expert queries', href: '/assistant', color: 'text-cyber-400' },
];

function NewsCard({ item, index }: { item: typeof newsItems[0]; index: number }) {
  const severityConfig = {
    critical: { bg: 'bg-red-500/10', border: 'border-red-500/20', badge: 'bg-red-500/20 text-red-300', dot: 'bg-red-500' },
    high: { bg: 'bg-orange-500/10', border: 'border-orange-500/20', badge: 'bg-orange-500/20 text-orange-300', dot: 'bg-orange-500' },
    medium: { bg: 'bg-amber-500/10', border: 'border-amber-500/20', badge: 'bg-amber-500/20 text-amber-300', dot: 'bg-amber-500' },
    low: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', badge: 'bg-blue-500/20 text-blue-300', dot: 'bg-blue-500' },
  }[item.severity]!;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      viewport={{ once: true }}
      className={`${severityConfig.bg} ${severityConfig.border} rounded-2xl border p-5 transition hover:scale-[1.01]`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${severityConfig.dot} shrink-0`} />
          <Badge className={`${severityConfig.badge} border-none text-[10px] uppercase tracking-wider`}>{item.severity}</Badge>
        </div>
        <span className="text-xs text-slate-500">{item.time}</span>
      </div>
      <h3 className="mt-3 text-sm font-semibold leading-6 text-white">{item.title}</h3>
      <p className="mt-2 text-xs leading-5 text-slate-400">{item.summary}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-slate-500">{item.source}</span>
        <span className="flex items-center gap-1 text-xs text-cyber-300">
          {item.readTime} read <ChevronRight />
        </span>
      </div>
    </motion.div>
  );
}

export function DashboardPage() {
  const { data } = useQuery({ queryKey: ['dashboard'], queryFn: getDashboardData });
  const [news, setNews] = useState<SecurityNewsItem[]>([]);

  useEffect(() => {
    getSecurityNews().then(setNews);
  }, []);

  const displayedNews: typeof newsItems = newsItems;

  return (
    <div className="space-y-6">
      <motion.div {...fadeUp} className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Executive Security Overview</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Live SOC command center. Real-time threat intelligence, AI-driven insights, and operational health across all analysis channels.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Activity className="h-4 w-4 text-emerald-400" />
          <span className="text-emerald-400">All systems operational</span>
          <span className="text-slate-500">|</span>
          <span>Last sync: {new Date().toLocaleTimeString()}</span>
        </div>
      </motion.div>

      <motion.div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" {...fadeUp} transition={{ delay: 0.05 }}>
        <StatCard title="Total Analyses" value={String(data?.totalAnalyses ?? 224)} change="↑ 12.4% this week" positive icon={<Activity className="h-5 w-5" />} />
        <StatCard title="Threats Detected" value={String(data?.threatsDetected ?? 58)} change="↑ 9.1% this week" positive={false} icon={<ShieldAlert className="h-5 w-5" />} />
        <StatCard title="Critical Alerts" value={String(data?.criticalAlerts ?? 4)} change="4 new in the last hour" positive={false} icon={<BellRing className="h-5 w-5" />} />
        <StatCard title="Security Score" value={String(data?.securityScore ?? 87)} change="Posture improving vs last week" positive icon={<Shield className="h-5 w-5" />} />
      </motion.div>

      <motion.div {...fadeUp} transition={{ delay: 0.1 }}>
        <ThreatIntelPanel />
      </motion.div>

      <motion.div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4" {...fadeUp} transition={{ delay: 0.12 }}>
        {quickActions.map((action) => (
          <a key={action.label} href={action.href} className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/[0.06]">
            <div className={`rounded-xl border border-white/10 bg-white/5 p-2.5 ${action.color}`}>
              <action.icon className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-white group-hover:text-cyber-300">{action.label}</p>
              <p className="text-xs text-slate-400">{action.desc}</p>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-500 transition group-hover:text-white" />
          </a>
        ))}
      </motion.div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <ThreatDistributionChart />
        <RiskScoreChart score={data?.securityScore ?? 87} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <MonthlyThreatTrendChart />
        <AnalysisVolumeChart />
      </div>

      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-cyber-panel/80 to-cyber-panel2/60 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-cyber-text">
              <Bot className="h-5 w-5" /> AI Security Insights
            </div>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">
              Platform analysis across {data?.totalAnalyses ?? 224} submissions this cycle. Three actionable intelligence updates generated.
            </p>
          </div>
          <Badge className="border-cyber-blue/20 bg-cyber-blue/10 text-cyber-text shrink-0">Model v2.8 Active</Badge>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            { icon: AlertCircle, title: 'Credential stuffing +22%', sub: 'After-hours spikes across APAC and EU regions', color: 'text-red-400' },
            { icon: Globe, title: 'QR phishing surge', sub: 'Two coordinated campaigns targeting finance division', color: 'text-amber-400' },
            { icon: Lock, title: 'Zero-day exposure', sub: '4 assets unpatched — vendor advisory just published', color: 'text-orange-400' },
          ].map((insight) => (
            <div key={insight.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className={`flex items-center gap-2 ${insight.color}`}>
                <insight.icon className="h-4 w-4" /> {insight.title}
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-400">{insight.sub}</p>
            </div>
          ))}
        </div>
      </div>

      <motion.div {...fadeUp} transition={{ delay: 0.15 }}>
        <SectionHeader
          title="Cybersecurity News & Threat Intelligence"
          subtitle="Stay informed with verified security advisories, CVE disclosures, and SOC-relevant articles"
        />
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {displayedNews.map((item, i) => (
            <NewsCard key={item.id} item={item as typeof newsItems[0]} index={i} />
          ))}
        </div>
      </motion.div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="p-5">
          <SectionHeader title="Recent Activity Feed" subtitle="Live event stream and analysis history" />
          <div className="space-y-3">
            {[
              ['Critical: Suspicious login from anomalous geo location', 'Identity', '2 min ago', 'high'],
              ['Critical: Malicious URL flagged during analysis (84% phishing)', 'URL Analyzer', '6 min ago', 'critical'],
              ['High: Brute-force pattern detected in auth logs', 'Log Analyzer', '14 min ago', 'high'],
              ['Medium: New AI recommendation generated', 'AI Assistant', '21 min ago', 'medium'],
            ].map(([event, source, timestamp, severity]) => (
              <div key={event} className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div>
                  <p className="font-medium text-white">{event}</p>
                  <p className="mt-1 text-xs text-slate-500">{source}</p>
                </div>
                <div className="text-right text-xs">
                  <p className="text-slate-400">{timestamp}</p>
                  <p className={`mt-2 rounded-full border px-2 py-1 ${
                    severity === 'critical' ? 'border-red-500/20 bg-red-500/10 text-red-300' :
                    severity === 'high' ? 'border-orange-500/20 bg-orange-500/10 text-orange-300' :
                    severity === 'medium' ? 'border-amber-500/20 bg-amber-500/10 text-amber-300' :
                    'border-white/10 bg-white/5 text-slate-200'
                  }`}>{severity.toUpperCase()}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <SectionHeader title="System Health" subtitle="API, database, AI service, and response times" />
          <div className="space-y-3">
            {[
              ['Database', 'Healthy', '2 ms', 'text-emerald-400'],
              ['API Gateway', 'Healthy', '38 ms', 'text-emerald-400'],
              ['AI Service', 'Healthy', '152 ms', 'text-emerald-400'],
              ['Analysis Queue', 'Healthy', '0 backlog', 'text-emerald-400'],
              ['Threat Intel Feed', 'Degraded', '312 ms', 'text-amber-400'],
              ['Log Pipeline', 'Latency spike', '891 ms', 'text-red-400'],
            ].map(([label, status, value, statusColor]) => (
              <div key={label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div>
                  <p className="font-medium text-white">{label}</p>
                  <p className="text-sm text-slate-400">{value}</p>
                </div>
                <span className={`text-xs ${statusColor}`}>{status}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-white/10 bg-gradient-to-br from-cyber-panel to-cyber-panel2 p-4">
            <div className="flex items-center gap-2 text-cyber-text">
              <Bot className="h-4 w-4" /> AI service online — threat reasoning model v2.8
            </div>
            <p className="mt-2 text-sm text-slate-400">Average completion latency is within the analyst response target. Gemini AI enrichment active for all queries.</p>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { icon: TrendingUp, label: 'Emerging Threats', value: '7 active', sub: 'Updated 12 min ago', color: 'text-red-400' },
          { icon: Users, label: 'Active Analysts', value: '24 online', sub: 'Across all time zones', color: 'text-cyber-blue' },
          { icon: Cpu, label: 'AI Enrichment', value: '99.7%', sub: 'Model performance', color: 'text-cyber-green' },
          { icon: Zap, label: 'Avg Response', value: '142ms', sub: 'Analysis pipeline', color: 'text-amber-400' },
        ].map((metric) => (
          <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-slate-400">
              <metric.icon className={`h-4 w-4 ${metric.color}`} />
              <span className="text-xs">{metric.label}</span>
            </div>
            <p className="mt-2 text-2xl font-semibold text-white">{metric.value}</p>
            <p className="text-xs text-slate-500">{metric.sub}</p>
          </div>
        ))}
      </div>

      {/* Right panel stacked on smaller viewports */}
      <div className="2xl:hidden">
        <RightPanel />
      </div>
    </div>
  );
}
