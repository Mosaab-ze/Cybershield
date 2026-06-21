export type Severity = 'low' | 'medium' | 'high' | 'critical';
export type AnalyzerType = 'url' | 'email' | 'command' | 'log' | 'file';

export interface ThreatCategory {
  name: string;
  count: number;
  color: string;
}

export interface AnalysisRecord {
  id: string;
  type: AnalyzerType;
  title: string;
  input: string;
  riskScore: number;
  phishingProbability?: number;
  severity: Severity;
  confidence: number;
  summary: string;
  recommendations: string[];
  createdAt: string;
  details?: Record<string, unknown>;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  event: string;
  severity: Severity;
  source: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  severity: Severity;
  time: string;
  unread: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  createdAt: string;
  citations?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  team: string;
  apiKeys: string[];
}

export interface DBModelCard {
  name: string;
  description: string;
  fields: string[];
}

export interface AIRecommendation {
  id: string;
  title: string;
  action: string;
  priority: 'Immediate' | 'High' | 'Medium';
}

export interface SecurityNewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  time: string;
}

export interface ThreatIntelSummary {
  headline: string;
  summary: string;
  emergingThreats: string[];
}

export interface UrlAnalysisResult {
  id: string;
  type: 'url';
  title: string;
  input: string;
  isValidUrl: boolean;
  domain: string;
  protocol: string;
  hasHttps: boolean;
  hasIpAddress: boolean;
  hasSuspiciousTld: boolean;
  hasUrlShortener: boolean;
  hasDoubleSlash: boolean;
  hasExcessiveDots: boolean;
  hasSuspiciousKeywords: boolean;
  suspiciousKeywords: string[];
  urlLength: number;
  pathLength: number;
  riskScore: number;
  phishingProbability: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
  summary: string;
  recommendations: string[];
  createdAt: string;
  details?: Record<string, unknown>;
}
