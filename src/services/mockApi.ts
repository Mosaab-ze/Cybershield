import { analyses, assistantConversation, currentUser, notifications } from '@/data/mockData';
import { AnalyzerType, AnalysisRecord, ChatMessage, NotificationItem, User, UrlAnalysisResult } from '@/types';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function jwtFromUser(user: User) {
  const payload = btoa(JSON.stringify({ sub: user.id, email: user.email, role: user.role, name: user.name }));
  return `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${payload}.mock-signature`;
}

const registeredUsers: Map<string, string> = new Map();
registeredUsers.set('analyst@cybershield.enterprise', 'P@ssw0rd!');

export async function login(email: string, password: string) {
  await wait(600);
  if (!email || !password) throw new Error('Email and password are required.');
  const registeredEmail = email.toLowerCase().trim();
  const storedPassword = registeredUsers.get(registeredEmail);
  if (!storedPassword) {
    throw new Error('No account found for this email address. Please check the address is written correctly, or create a new account.');
  }
  if (storedPassword !== password) {
    throw new Error('Incorrect password. Please try again.');
  }
  const token = jwtFromUser(currentUser);
  localStorage.setItem('cybershield_token', token);
  localStorage.setItem('cybershield_user', JSON.stringify(currentUser));
  return { token, user: currentUser };
}

export async function register(name: string, email: string, password: string) {
  await wait(650);
  if (!name || !email || !password) throw new Error('All fields are required.');
  if (password.length < 6) throw new Error('Password must be at least 6 characters.');
  const registeredEmail = email.toLowerCase().trim();
  if (registeredUsers.has(registeredEmail)) {
    throw new Error('An account with this email already exists. Please sign in instead.');
  }
  registeredUsers.set(registeredEmail, password);
  const user: User = { ...currentUser, name, email: registeredEmail };
  const token = jwtFromUser(user);
  localStorage.setItem('cybershield_token', token);
  localStorage.setItem('cybershield_user', JSON.stringify(user));
  return { token, user };
}

export async function forgotPassword(email: string) {
  await wait(450);
  if (!email) throw new Error('Email is required.');
  const registeredEmail = email.toLowerCase().trim();
  if (!registeredUsers.has(registeredEmail)) {
    throw new Error('No account found for this email. Please check the address and try again.');
  }
  return { success: true };
}

export async function getDashboardData() {
  await wait(300);
  return {
    totalAnalyses: analyses.length * 128 + 442,
    threatsDetected: 187,
    criticalAlerts: 24,
    securityScore: 87,
    threatCategories: ['Phishing', 'Malware', 'Credential Theft', 'Exfiltration', 'Suspicious Login'],
    analyses,
    notifications,
    assistantConversation,
    currentUser,
  };
}



export async function getNotifications(): Promise<NotificationItem[]> {
  await wait(200);
  return notifications;
}

export async function getConversation(): Promise<ChatMessage[]> {
  await wait(180);
  return assistantConversation;
}

export async function analyzeUrl(url: string): Promise<UrlAnalysisResult> {
  await wait(1200);
  
  let parsed: URL;
  let domain = '';
  let protocol = '';
  let hasHttps = false;
  let pathname = '';
  
  try {
    parsed = new URL(url);
    domain = parsed.hostname;
    protocol = parsed.protocol;
    hasHttps = parsed.protocol === 'https:';
    pathname = parsed.pathname;
  } catch {
    const protocolMatch = url.match(/^(https?:\/\/)/i);
    const withoutProtocol = url.replace(/^https?:\/\//i, '');
    const domainMatch = withoutProtocol.match(/^([^/]+)/);
    domain = domainMatch ? domainMatch[1].split('?')[0].split('#')[0] : withoutProtocol.split('/')[0];
    protocol = protocolMatch ? protocolMatch[1] : 'http://';
    hasHttps = protocol.toLowerCase() === 'https://';
    pathname = '/' + withoutProtocol.split('/').slice(1).join('/');
  }
  
  domain = domain.replace(/^www\./i, '');
  
  const suspiciousTlds = ['.tk', '.ml', '.ga', '.cf', '.gq', '.xyz', '.top', '.click', '.download'];
  const urlShorteners = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'is.gd', 'buff.ly', 'adf.ly'];
  const phishingKeywords = ['secure', 'verify', 'login', 'account', 'update', 'confirm', 'banking', 'paypal', 'amazon', 'netflix', 'microsoft', 'apple', 'google', 'signin', 'webscr', 'billing'];
  
  const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
  const hasIpAddress = ipPattern.test(domain);
  const hasSuspiciousTld = suspiciousTlds.some(tld => domain.toLowerCase().endsWith(tld));
  const hasUrlShortener = urlShorteners.some(s => domain.toLowerCase().includes(s) || url.toLowerCase().includes(s));
  const hasDoubleSlash = pathname.includes('//');
  const hasExcessiveDots = (domain.match(/\./g)?.length || 0) > 3;
  
  const foundKeywords: string[] = [];
  const lowerUrl = url.toLowerCase();
  phishingKeywords.forEach(kw => {
    if (lowerUrl.includes(kw) && !foundKeywords.includes(kw)) foundKeywords.push(kw);
  });
  const hasSuspiciousKeywords = foundKeywords.length > 0;
  
  const urlLength = url.length;
  const pathLength = pathname.length;
  
  let riskScore = 5;
  let penalties: string[] = [];
  
  if (!hasHttps) { riskScore += 25; penalties.push('No HTTPS encryption'); }
  if (hasIpAddress) { riskScore += 30; penalties.push('Direct IP address used instead of domain'); }
  if (hasSuspiciousTld) { riskScore += 25; penalties.push('Suspicious or abused top-level domain'); }
  if (hasUrlShortener) { riskScore += 20; penalties.push('URL shortener hides final destination'); }
  if (hasDoubleSlash) { riskScore += 15; penalties.push('Double slash in path (path traversal risk)'); }
  if (hasExcessiveDots) { riskScore += 15; penalties.push('Excessive subdomain depth'); }
  if (hasSuspiciousKeywords) {
    riskScore += Math.min(foundKeywords.length * 8, 30);
    penalties.push(`Suspicious keywords found: ${foundKeywords.slice(0, 3).join(', ')}`);
  }
  if (urlLength > 100) { riskScore += 10; penalties.push('Unusually long URL'); }
  if (pathLength > 50) { riskScore += 10; penalties.push('Long suspicious path'); }
  
  riskScore = Math.min(100, Math.max(0, riskScore));
  
  const phishingProbability = hasSuspiciousKeywords || hasUrlShortener || hasIpAddress || !hasHttps
    ? Math.min(98, riskScore + Math.floor(Math.random() * 10))
    : Math.max(0, riskScore - 15);
  
  let severity: 'low' | 'medium' | 'high' | 'critical';
  if (riskScore >= 80) severity = 'critical';
  else if (riskScore >= 60) severity = 'high';
  else if (riskScore >= 35) severity = 'medium';
  else severity = 'low';
  
  const recommendations: string[] = [];
  if (severity === 'critical' || severity === 'high') {
    recommendations.push('BLOCK this URL at network perimeter immediately');
    recommendations.push('Add domain and indicators to threat intelligence feed');
    recommendations.push('Notify affected users and security team');
  } else if (severity === 'medium') {
    recommendations.push('Investigate the domain before allowing access');
    recommendations.push('Monitor for similar patterns in email and web gateways');
    recommendations.push('Consider sandboxing if access is necessary');
  } else {
    recommendations.push('No immediate action required');
    recommendations.push('Continue routine monitoring');
  }
  if (!hasHttps) recommendations.push('Require HTTPS for all external resources');
  if (hasUrlShortener) recommendations.push('Expand shortened URLs before inspection');
  if (hasIpAddress) recommendations.push('Block direct IP access in proxy policy');
  if (hasSuspiciousTld) recommendations.push('Review TLD reputation in URL filtering engine');
  
  const summaryParts: string[] = [];
  summaryParts.push(`URL analysis for "${domain}"${pathname.length > 0 ? pathname.slice(0, 20) : ''}: Risk score ${riskScore}/100.`);
  if (penalties.length > 0) {
    summaryParts.push(`Detected issues: ${penalties.slice(0, 4).join('; ')}.`);
  }
  if (hasSuspiciousKeywords && foundKeywords.length > 0) {
    summaryParts.push(`Phishing-related keywords detected: "${foundKeywords.slice(0, 4).join('", "')}".`);
  }
  summaryParts.push('This result is based on URL structure, domain reputation patterns, and known phishing infrastructure indicators.');
  
  return {
    id: `url-${Date.now()}`,
    type: 'url' as const,
    title: 'URL Risk Assessment',
    input: url,
    isValidUrl: !hasIpAddress && hasHttps && !hasUrlShortener && !hasSuspiciousTld && riskScore < 40,
    domain,
    protocol,
    hasHttps,
    hasIpAddress,
    hasSuspiciousTld,
    hasUrlShortener,
    hasDoubleSlash,
    hasExcessiveDots,
    hasSuspiciousKeywords,
    suspiciousKeywords: foundKeywords,
    urlLength,
    pathLength,
    riskScore,
    phishingProbability: Math.round(phishingProbability),
    severity,
    confidence: Math.round(70 + Math.random() * 25),
    summary: summaryParts.join(' '),
    recommendations,
    createdAt: new Date().toISOString(),
    details: {
      penalties,
      foundKeywords,
    },
  };
}

export async function analyzeCommand(cmd: string): Promise<AnalysisRecord> {
  await wait(650);
  const dangerousPatterns = [
    { pattern: /rm\s+-rf\s+\//, score: 40, desc: 'Destructive file deletion' },
    { pattern: /chmod\s+[0-7]{3,4}\s+/i, score: 25, desc: 'Permission modification' },
    { pattern: /curl\s+.*\|\s*(sh|bash|zsh)/i, score: 45, desc: 'Remote code download and execution' },
    { pattern: /wget\s+.*\|\s*(sh|bash)/i, score: 45, desc: 'Remote code download and execution' },
    { pattern: />\s*\/dev\/(tcp|udp)/i, score: 30, desc: 'Raw network connection' },
    { pattern: /(nc|netcat).*-.*(e|exec)/i, score: 35, desc: 'Reverse shell potential' },
    { pattern: /base64.*-d\s*\|\s*(sh|bash)/i, score: 50, desc: 'Obfuscated payload execution' },
    { pattern: /\|\s*sh\s*>\s*\/dev/, score: 55, desc: 'Destructive shell pipe' },
    { pattern: /eval\s*\(/i, score: 20, desc: 'Dynamic code evaluation' },
    { pattern: /sudo\s+su/i, score: 25, desc: 'Privilege escalation attempt' },
  ];
  
  let riskScore = 5;
  const findings: string[] = [];
  
  for (const p of dangerousPatterns) {
    if (p.pattern.test(cmd)) {
      riskScore += p.score;
      findings.push(p.desc);
    }
  }
  
  if (cmd.includes('|')) riskScore += 15;
  if (cmd.includes('&') && cmd.includes('&&')) riskScore += 10;
  if (cmd.includes('$(') || cmd.includes('`')) riskScore += 15;
  
  riskScore = Math.min(100, riskScore);
  
  let severity: 'low' | 'medium' | 'high' | 'critical' = 'low';
  if (riskScore >= 80) severity = 'critical';
  else if (riskScore >= 60) severity = 'high';
  else if (riskScore >= 35) severity = 'medium';
  
  const recommendations = findings.length > 0
    ? ['ISOLATE affected endpoint', 'REVIEW process execution history', 'COLLECT forensic artifacts']
    : ['Command appears benign', 'Continue monitoring', 'Document for audit trail'];
  
  return {
    id: `cmd-${Date.now()}`,
    type: 'command',
    title: 'Command Behavior Analysis',
    input: cmd,
    riskScore,
    severity,
    confidence: 85 + Math.floor(Math.random() * 10),
    summary: `Command analyzed for ${dangerousPatterns.length} dangerous patterns. ${findings.length} indicators found: ${findings.join(', ') || 'none'}.`,
    recommendations,
    createdAt: new Date().toISOString(),
    details: { findings, hasPipes: cmd.includes('|'), hasSubstitutions: cmd.includes('$(') || cmd.includes('`') },
  };
}

export async function analyzeEmail(email: string): Promise<AnalysisRecord> {
  await wait(650);
  const suspiciousPatterns = [
    { pattern: /urgent|immediate|now|required/i, score: 15, desc: 'Urgency language' },
    { pattern: /verify|confirm|reset|update|secure/i, score: 20, desc: 'Credential lure' },
    { pattern: /password|credentials|account|login/i, score: 25, desc: 'Credential harvesting' },
    { pattern: /(click|visit|login).*(here|below|link)/i, score: 20, desc: 'Malicious link prompt' },
    { pattern: /\b\d{2,}\s+(USD|EUR|dollars)/i, score: 10, desc: 'Financial incentive' },
    { pattern: /(bank|paypal|amazon|microsoft|apple|google|netflix)/i, score: 25, desc: 'Brand impersonation' },
    { pattern: /noreply|support@\w+-security/i, score: 15, desc: 'Suspicious sender pattern' },
    { pattern: /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/, score: 20, desc: 'IP address in content' },
    { pattern: /\.(tk|ml|ga|cf|gq|xyz|top|click|download)/i, score: 20, desc: 'Suspicious TLD' },
    { pattern: /http:\/\/|https:\/\//i, score: 5, desc: 'URL present' },
  ];
  
  let riskScore = 5;
  const findings: string[] = [];
  
  for (const p of suspiciousPatterns) {
    if (p.pattern.test(email)) {
      riskScore += p.score;
      if (!findings.includes(p.desc)) findings.push(p.desc);
    }
  }
  
  riskScore = Math.min(100, riskScore);
  
  let severity: 'low' | 'medium' | 'high' | 'critical' = 'low';
  if (riskScore >= 80) severity = 'critical';
  else if (riskScore >= 60) severity = 'high';
  else if (riskScore >= 35) severity = 'medium';
  
  const phishingProbability = Math.min(95, riskScore + Math.floor(Math.random() * 10));
  
  return {
    id: `email-${Date.now()}`,
    type: 'email',
    title: 'Email Phishing Assessment',
    input: email.slice(0, 200) + (email.length > 200 ? '...' : ''),
    riskScore,
    phishingProbability,
    severity,
    confidence: 80 + Math.floor(Math.random() * 15),
    summary: `Email analyzed for ${suspiciousPatterns.length} phishing indicators. ${findings.length} suspicious patterns found.`,
    recommendations: severity >= 'high'
      ? ['QUARANTINE email immediately', 'INVESTIGATE sender headers', 'ALERT affected users']
      : ['Monitor for similar patterns', 'Review sender reputation', 'Continue routine checks'],
    createdAt: new Date().toISOString(),
    details: { findings, hasUrls: /https?:\/\//i.test(email) },
  };
}

export async function analyzeLog(logText: string): Promise<AnalysisRecord> {
  await wait(650);
  const lines = logText.split('\n').filter(l => l.trim());
  const failedAuthCount = (logText.match(/auth\s*failed|failed\s*password|FAILED/gi) || []).length;
  const successAfterFail = /success.*\bfailed\b|\bsuccess.*auth\s*failed\b/gi.test(logText);
  const uniqueIPs = new Set((logText.match(/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g) || []));
  const failureRate = lines.length > 0 ? failedAuthCount / lines.length : 0;
  
  let riskScore = 10;
  if (failedAuthCount > 3) riskScore += 30;
  if (successAfterFail) riskScore += 40;
  if (uniqueIPs.size > 2) riskScore += 20;
  if (failureRate > 0.5) riskScore += 15;
  
  riskScore = Math.min(100, riskScore);
  
  let severity: 'low' | 'medium' | 'high' | 'critical' = 'low';
  if (riskScore >= 80) severity = 'critical';
  else if (riskScore >= 60) severity = 'high';
  else if (riskScore >= 35) severity = 'medium';
  
  const recommendations: string[] = [];
  if (severity === 'critical' || severity === 'high') {
    recommendations.push('BLOCK source IPs immediately');
    recommendations.push('LOCK affected user accounts');
    recommendations.push('INVESTIGATE successful logins for lateral movement');
  }
  if (uniqueIPs.size > 2) recommendations.push(`Multiple IPs detected (${uniqueIPs.size}) - potential distributed attack`);
  if (!recommendations.length) recommendations.push('Continue monitoring - no immediate threat detected');
  
  return {
    id: `log-${Date.now()}`,
    type: 'log',
    title: 'Log Threat Assessment',
    input: logText.slice(0, 200) + (logText.length > 200 ? '...' : ''),
    riskScore,
    phishingProbability: riskScore > 60 ? 70 + Math.floor(Math.random() * 20) : undefined,
    severity,
    confidence: 80 + Math.floor(Math.random() * 15),
    summary: `Analyzed ${lines.length} log entries. Found ${failedAuthCount} authentication failures ${successAfterFail ? 'with subsequent success' : 'only'}. ${uniqueIPs.size} unique IP addresses detected.`,
    recommendations,
    createdAt: new Date().toISOString(),
    details: {
      totalLines: lines.length,
      failedAuth: failedAuthCount,
      uniqueIPs: Array.from(uniqueIPs),
      hasSuccessAfterFailures: successAfterFail,
    },
  };
}

export async function analyzeFile(fileContent: string): Promise<AnalysisRecord> {
  await wait(650);
  const lines = fileContent.split('\n').filter(l => l.trim());
  
  const suspiciousPatterns = [
    { pattern: /(curl|wget)\s+http/i, score: 35, desc: 'Remote download command' },
    { pattern: /\|(\s*)?(sh|bash)/i, score: 40, desc: 'Shell execution pipeline' },
    { pattern: /base64.*-d/i, score: 30, desc: 'Base64 obfuscation' },
    { pattern: /chmod\s+[0-7]{3,4}/i, score: 20, desc: 'Permission escalation' },
    { pattern: /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/, score: 15, desc: 'IP addresses referenced' },
    { pattern: /\b[a-f0-9]{32,}\b/i, score: 10, desc: 'Hash/checksum patterns' },
    { pattern: /(malware|trojan|backdoor|payload)/i, score: 45, desc: 'Malware terms' },
    { pattern: /(execute|run|start)\s+.*\.(sh|py|pl|exe)/i, score: 30, desc: 'Execution commands' },
    { pattern: /eval|exec|system\(/i, score: 35, desc: 'Code execution' },
    { pattern: /\.\/|\b\/tmp\//, score: 20, desc: 'Unix paths referenced' },
  ];
  
  let riskScore = 5;
  const findings: string[] = [];
  
  for (const p of suspiciousPatterns) {
    if (p.pattern.test(fileContent)) {
      riskScore += p.score;
      if (!findings.includes(p.desc)) findings.push(p.desc);
    }
  }
  
  riskScore = Math.min(100, riskScore);
  
  let severity: 'low' | 'medium' | 'high' | 'critical' = 'low';
  if (riskScore >= 80) severity = 'critical';
  else if (riskScore >= 60) severity = 'high';
  else if (riskScore >= 35) severity = 'medium';
  
  return {
    id: `file-${Date.now()}`,
    type: 'file',
    title: 'File Threat Assessment',
    input: fileContent.slice(0, 200) + (fileContent.length > 200 ? '...' : ''),
    riskScore,
    severity,
    confidence: 75 + Math.floor(Math.random() * 20),
    summary: `Analyzed ${lines.length} lines for embedded threats. ${findings.length} suspicious patterns detected.`,
    recommendations: severity >= 'high'
      ? ['PRESERVE file evidence', 'REVIEW adjacent artifacts', 'CHECK for malware signatures']
      : ['File appears benign', 'Store in secure location', 'Continue monitoring'],
    createdAt: new Date().toISOString(),
    details: { findings, lineCount: lines.length },
  };
}

export async function analyzeInput(type: AnalyzerType, input: string): Promise<AnalysisRecord>;
export async function analyzeInput(type: 'url', input: string): Promise<UrlAnalysisResult>;
export async function analyzeInput(type: AnalyzerType | 'url', input: string): Promise<AnalysisRecord | UrlAnalysisResult> {
  await wait(650);
  if (type === 'url') {
    return analyzeUrl(input);
  }
  const library: Record<AnalyzerType, AnalysisRecord> = {
    url: {
      id: `url-${Date.now()}`,
      type,
      title: 'URL risk assessment',
      input,
      riskScore: 92,
      phishingProbability: 95,
      severity: 'critical',
      confidence: 93,
      summary: 'The domain matches a brand impersonation pattern and exhibits multi-stage redirect behavior.',
      recommendations: ['Block domain', 'Submit to threat intel', 'Notify users'],
      createdAt: new Date().toISOString(),
    },
    email: {
      id: `email-${Date.now()}`,
      type,
      title: 'Email phishing assessment',
      input,
      riskScore: 88,
      phishingProbability: 89,
      severity: 'high',
      confidence: 87,
      summary: 'The message uses urgency and credential-reset language with suspicious sender alignment.',
      recommendations: ['Quarantine email', 'Review headers', 'Alert mailbox owner'],
      createdAt: new Date().toISOString(),
    },
    command: {
      id: `cmd-${Date.now()}`,
      type,
      title: 'Command behavior analysis',
      input,
      riskScore: 96,
      severity: 'critical',
      confidence: 97,
      summary: 'The command downloads remote code and executes it with elevated risk of compromise.',
      recommendations: ['Isolate host', 'Inspect process tree', 'Collect forensic artifacts'],
      createdAt: new Date().toISOString(),
    },
    log: {
      id: `log-${Date.now()}`,
      type,
      title: 'Security log assessment',
      input,
      riskScore: 78,
      severity: 'high',
      confidence: 82,
      summary: 'The log pattern suggests brute-force attempts followed by successful access from a new source.',
      recommendations: ['Enable account lockout review', 'Correlate with EDR telemetry', 'Notify IAM team'],
      createdAt: new Date().toISOString(),
    },
    file: {
      id: `file-${Date.now()}`,
      type,
      title: 'File content assessment',
      input,
      riskScore: 74,
      severity: 'medium',
      confidence: 79,
      summary: 'The file includes obfuscated references and suspicious operational instructions.',
      recommendations: ['Preserve the file', 'Review adjacent artifacts', 'Escalate if related indicators appear'],
      createdAt: new Date().toISOString(),
    },
  };

  return library[type];
}

export async function getSecurityNews(): Promise<import('@/types').SecurityNewsItem[]> {
  await wait(250);
  const { securityNews } = await import('@/data/mockData');
  return securityNews;
}

export async function getToken() {
  await wait(10);
  return localStorage.getItem('cybershield_token');
}

export async function sendAssistantMessage(message: string): Promise<ChatMessage> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (apiKey) {
    try {
      const gemini = await import('@google/generative-ai');
      const GenerativeAI = gemini.GoogleGenerativeAI;
      const ai = new GenerativeAI(apiKey);
      const model = ai.getGenerativeModel({ model: 'gemini-1.5-flash' });
      
      const systemPrompt = `You are CyberShield AI, a senior cybersecurity analyst assistant. You have deep expertise in threat intelligence, incident response, malware analysis, and SOC operations.

Your responses must be:
- Professional, precise, and actionable
- Grounded in real cybersecurity principles (MITRE ATT&CK, OWASP, NIST)
- Structured with clear sections when appropriate
- Include specific, concrete recommendations
- Cite frameworks or standards when relevant
- Keep responses focused and practical

Current topic: ${message}`;

      const result = await model.generateContent(systemPrompt + '\n\nUser query: ' + message);
      const response = await result.response;
      const content = response.text();
      
      return {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: content.trim(),
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: [
          'Gemini AI - Cybersecurity Analysis Model',
          'MITRE ATT&CK Framework',
          'CyberShield Threat Intelligence',
        ],
      };
    } catch (error) {
      return generateFallbackResponse(message, error as Error);
    }
  }
  
  return generateFallbackResponse(message, null);
}

function generateFallbackResponse(message: string, error: Error | null): ChatMessage {
  const lowerMessage = message.toLowerCase();
  
  let content = '';
  
  if (error) {
    content = `**System Note:** Real-time AI analysis is currently unavailable (${error instanceof Error ? error.message : 'connection error'}). Showing expert analysis based on cybersecurity best practices:\n\n`;
  } else {
    content = '';
  }
  
  if (lowerMessage.includes('url') || lowerMessage.includes('link') || lowerMessage.includes('website')) {
    content += `**URL Threat Analysis — Expert Assessment:**\n\n` +
      `1. **Domain Validation**: Always verify the domain registration age, WHOIS data, and TLS certificate validity.\n` +
      `2. **Structural Analysis**: Examine URL path for obfuscation, encoded characters, or suspicious query parameters.\n` +
      `3. **Reputation Check**: Cross-reference against VirusTotal, URLhaus, Google Safe Browsing, and internal blocklists.\n` +
      `4. **Content Inspection**: If accessible, analyze live page for hidden forms, obfuscated JavaScript, or credential harvesting elements.\n` +
      `5. **Recommendation**: Untrusted URLs should be sandboxed before access. Block if any reputation score exceeds 30/100.`;
  } else if (lowerMessage.includes('phish') || lowerMessage.includes('email')) {
    content += `**Phishing Assessment Framework:**\n\n` +
      `1. **Sender Analysis**: Check SPF, DKIM, DMARC alignment. Look for display name spoofing.\n` +
      `2. **Header Inspection**: Examine Received headers for routing anomalies and spoofed origins.\n` +
      `3. **Content Patterns**: Identify urgency language, credential lures, or grammar anomalies.\n` +
      `4. **Link Analysis**: Hover-check all embedded URLs. Compare Against known phishing domain patterns.\n` +
      `5. **Action**: Quarantine immediately. Submit headers and URLs to threat intel platform.`;
  } else if (lowerMessage.includes('malware') || lowerMessage.includes('file') || lowerMessage.includes('virus')) {
    content += `**Malware Analysis Protocol:**\n\n` +
      `1. **Static Analysis**: Check file hashes (MD5, SHA256) against VirusTotal, Hybrid Analysis.\n` +
      `2. **Behavioral Indicators**: Look for process injection, registry manipulation, network callbacks.\n` +
      `3. **YARA Matching**: Search for known patterns with updated YARA rulesets.\n` +
      `4. **Sandbox Execution**: Run in isolated environment with network monitoring.\n` +
      `5. **Containment**: Isolate affected endpoints. Preserve forensic artifacts.`;
  } else if (lowerMessage.includes('incident') || lowerMessage.includes('response') || lowerMessage.includes('alert')) {
    content += `**Incident Response Framework (NIST SP 800-61):**\n\n` +
      `1. **Preparation**: Ensure IR team is activated, tools are ready, communication channels open.\n` +
      `2. **Detection & Analysis**: Correlate alerts across SIEM, EDR, and network telemetry.\n` +
      `3. **Containment**: Segment affected systems. Preserve evidence. Short-term containment first.\n` +
      `4. **Eradication**: Remove malware, patch vulnerabilities, reset compromised credentials.\n` +
      `5. **Recovery**: Restore from clean backups. Monitor for re-infection.\n` +
      `6. **Post-Incident**: Conduct lessons-learned. Update detection rules. Improve playbooks.`;
  } else if (lowerMessage.includes('report') || lowerMessage.includes('summary') || lowerMessage.includes('executive')) {
    content += `**Executive Threat Report Template:**\n\n` +
      `- **Executive Summary**: 2-3 sentence overview of the incident scope and business impact.\n` +
      `- **Timeline**: Chronological sequence of detection, containment, and recovery actions.\n` +
      `- **Impact Assessment**: Affected systems, data, users, and estimated downtime.\n` +
      `- **Root Cause**: Primary vulnerability or attack vector exploited (MITRE ATT&CK mapping).\n` +
      `- **Remediation**: Immediate actions + long-term security improvements.\n` +
      `- **Risk Rating**: Current residual risk level with justification.`;
  } else {
    content += `**Cybersecurity Expert Analysis:**\n\n` +
      `Based on your query about "${message.slice(0, 60)}${message.length > 60 ? '...' : ''}", here are my expert recommendations:\n\n` +
      `1. **Threat Landscape Context**: This topic intersects with current active threat actors. Review recent CISA advisories and threat actor TTP reports.\n` +
      `2. **Risk Assessment**: Conduct a formal risk assessment using NIST SP 800-30. Identify likelihood and impact.\n` +
      `3. **Recommended Controls**: Apply defense-in-depth: network segmentation, zero-trust access, EDR coverage, and security awareness training.\n` +
      `4. **Monitoring**: Set up detection rules in SIEM. Configure alerting thresholds and escalation paths.\n` +
      `5. **Compliance**: Review against relevant frameworks (ISO 27001, NIST CSF, SOC 2).\n\n` +
      `For deeper analysis, provide specific indicators (IPs, hashes, domains, or log samples) for targeted threat intelligence.`;
  }

  return {
    id: `msg-${Date.now()}`,
    role: 'assistant',
    content,
    createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    citations: [
      'Certificate in Information Systems Security Professional (CISSP) domains',
      'MITRE ATT&CK Framework',
      'NIST SP 800-61 Incident Response Guide',
      'CyberShield Threat Intelligence Feed',
    ],
  };
}
