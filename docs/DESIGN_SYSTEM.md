# AI CyberShield Enterprise — UI/UX Design System

> Enterprise-grade Security Operations Center (SOC) platform design specification.
> Stack: React · TypeScript · Tailwind CSS · Recharts · Framer Motion · Expo React Native

---

## 1. Product Vision

**AI CyberShield Enterprise** is a unified threat analysis and SOC operations platform for security analysts, incident responders, and IT administrators. It combines AI-powered analysis (URL, email, log, command, file) with executive dashboards, live alerting, and an embedded security assistant.

**Design north star:** Trustworthy, data-dense, calm under pressure — comparable to Splunk, Microsoft Defender, or CrowdStrike, achievable by a student team in ~4 weeks.

---

## 2. Target Users & Personas

| Persona | Goal | Primary Screens |
|---------|------|-----------------|
| **SOC Analyst** | Triage alerts, run analyses, document incidents | Dashboard, Analyzers, Reports |
| **Incident Responder** | Investigate critical events, export evidence | Log/Command/File Analyzer, Reports |
| **Security Engineer** | Monitor system health, tune integrations | Dashboard, Settings |
| **IT Administrator** | User management, API keys, compliance | Settings, Reports |
| **Cybersecurity Student** | Learn threat patterns via AI explanations | All analyzers, AI Assistant |

---

## 3. Information Architecture

```
AI CyberShield Enterprise
├── Auth
│   ├── Login
│   ├── Register
│   └── Forgot Password
├── Operations (Protected)
│   ├── Dashboard                    ← Flagship SOC overview
│   ├── Analysis Modules
│   │   ├── URL Analysis
│   │   ├── Email Analysis
│   │   ├── Log Analysis
│   │   ├── Command Analysis
│   │   └── Incident Files
│   ├── AI Assistant
│   ├── Reports
│   ├── Settings
│   └── Profile
└── Mobile Companion (Expo)
    ├── Dashboard
    ├── Quick Analysis
    ├── Notifications
    ├── AI Assistant
    └── Incidents
```

---

## 4. Navigation Architecture

### Desktop (≥1280px)

```
┌──────────────┬─────────────────────────────────────────────┬──────────────┐
│ LEFT SIDEBAR │ TOP NAV: Search | Theme | Notifications |   │ RIGHT PANEL  │
│ 280px fixed  │          User Profile                       │ 360px        │
│              ├─────────────────────────────────────────────┤ (Dashboard)  │
│ Logo         │                                             │ Live Alerts  │
│ Dashboard    │           MAIN CONTENT                      │ AI Recs      │
│ Analyzers ×5 │                                             │ Security News│
│ AI Assistant │                                             │              │
│ Reports      │                                             │              │
│ Settings     │                                             │              │
└──────────────┴─────────────────────────────────────────────┴──────────────┘
```

### Mobile (<1280px)

- Sidebar → bottom tab bar (Dashboard, Analyze, Alerts, Assistant, More)
- Right panel → collapsible drawer or stacked below main content
- Top bar → compact search icon, notification badge

---

## 5. Color System

### Core Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `cyber-950` | `#050816` | App background, deepest layer |
| `cyber-900` | `#08101F` | Sidebar, header backdrop |
| `cyber-800` | `#0D1628` | Primary panels |
| `cyber-700` | `#111C33` | Elevated panels, cards |
| `cyber-600` | `#20304D` | Borders, dividers |
| `cyber-blue` | `#4DA3FF` | Primary accent, links, CTAs |
| `cyber-cyan` | `#3DDCFF` | Data highlights, charts |
| `cyber-green` | `#2ED47A` | Healthy, low severity, success |
| `cyber-amber` | `#FFB547` | Warning, medium severity |
| `cyber-danger` | `#FF5D5D` | Critical alerts, errors |
| `cyber-text` | `#EAF0FF` | Primary text |
| `cyber-muted` | `#9DA9C8` | Secondary text |

### Severity Scale

| Level | Color | Badge Style |
|-------|-------|-------------|
| Low | `#2ED47A` | Green tint, 10% bg |
| Medium | `#FFB547` | Amber tint |
| High | `#FF8C42` | Orange tint |
| Critical | `#FF5D5D` | Red tint, pulse optional |

### Background Treatments

- **cyber-grid**: Radial blue/cyan gradients over deep navy
- **cyber-aurora**: Multi-color ambient glow for hero sections
- **glass-card**: `bg-white/5 backdrop-blur-xl border-white/10`

---

## 6. Typography

| Role | Font | Weight | Size |
|------|------|--------|------|
| Display / Page titles | Space Grotesk | 700 | 30–36px |
| Section headers | Inter | 600 | 18–20px |
| Body | Inter | 400–500 | 14px |
| Labels / captions | Inter | 500 | 12px |
| Code / IOCs | JetBrains Mono | 400 | 13px |

**Hierarchy rules:**
1. One display title per page
2. Section headers always paired with muted subtitle
3. Data values use semibold white; labels use slate-400

---

## 7. Spacing & Layout Grid

- Base unit: **4px**
- Card padding: **20px** (`p-5`)
- Section gap: **24px** (`space-y-6`)
- Grid gap: **16–24px**
- Border radius: **12px** inputs, **16px** cards (`rounded-2xl`)
- Max content width: fluid within main column

---

## 8. Component Library

### Atoms
- `Button` — primary (cyber-blue), secondary (glass)
- `Badge` — severity, status, tags
- `Card` — glass panel container
- `ConfidenceMeter` — horizontal progress bar
- `DropZone` — drag-and-drop file area

### Molecules
- `StatCard` — KPI with trend indicator
- `SectionHeader` — title + subtitle
- `ResultPanel` — analysis output with score, severity, AI explanation
- `AnalysisInput` — form + dropzone + quick examples

### Organisms
- `Sidebar` — primary navigation
- `TopBar` — search, notifications, profile
- `RightPanel` — live alerts, AI recs, news feed
- `ThreatDistributionChart`, `RiskScoreChart`, etc.

### Templates
- `AppShell` — sidebar + topbar + main + optional right rail
- `AuthLayout` — centered auth card

---

## 9. Page Layouts (Wireframes)

### 9.1 Dashboard

```
┌─────────────────────────────────────────────────────────────────┐
│ Security Operations Dashboard                                    │
│ Live SOC overview, AI insights, threat distribution...         │
├─────────┬─────────┬─────────┬─────────┐                         │
│ Analyses│ Threats │ Critical│ Score   │  ← StatCards (4-col)   │
├─────────────────────────┬───────────┤                         │
│ Threat Distribution     │ Risk Gauge│  ← Charts row 1          │
│ + AI Threat Summary     │ Animated  │                         │
├─────────────────────────┴───────────┤                         │
│ Monthly Trend    │ Analysis Volume  │  ← Charts row 2          │
├──────────────────┬──────────────────┤                         │
│ Risk History     │ AI Insights      │  ← Row 3                 │
├──────────────────┬──────────────────┤                         │
│ Recent Activity  │ System Health    │  ← Row 4                 │
└──────────────────┴──────────────────┘                         │
```

**Right Panel (Dashboard only):**
```
┌─────────────────────┐
│ ● Live Alerts       │
│  [critical] Phish.. │
│  [medium] DB lat..  │
├─────────────────────┤
│ ◆ AI Recommendations│
│  Block domain...    │
│  Enable MFA...      │
├─────────────────────┤
│ ◇ Security News     │
│  CISA advisory...   │
│  Zero-day patch...  │
└─────────────────────┘
```

### 9.2 Analyzer Page (URL / Email / Log / Command / File)

```
┌─────────────────────────────────────────┐
│ [Module Name]                           │
│ Brief description                       │
├─────────────────────────────────────────┤
│ INPUT SECTION                           │
│ ┌─────────────────────────────────────┐ │
│ │  Drag & drop zone OR textarea       │ │
│ └─────────────────────────────────────┘ │
│ [Quick Example] [Quick Example]         │
│ [Submit Analysis]                       │
├─────────────────────────────────────────┤
│ RESULT SECTION                          │
│ Severity Badge          Attack Class    │
│ ┌──────┐ ┌──────┐ ┌──────┐             │
│ │ Risk │ │ Conf │ │Threat│             │
│ └──────┘ └──────┘ └──────┘             │
│ AI Explanation  │  Recommendations      │
│ Confidence Meter                        │
└─────────────────────────────────────────┘
```

### 9.3 AI Assistant

```
┌──────────────┬──────────────────────────────────┐
│ Suggested    │ AI Assistant                     │
│ Prompts      │ ┌──────────────────────────────┐ │
│              │ │ Conversation history         │ │
│ [Prompt 1]   │ │ User bubble (right, blue)    │ │
│ [Prompt 2]   │ │ Assistant bubble (left)      │ │
│ [Prompt 3]   │ └──────────────────────────────┘ │
│              │ [Input................] [Send]   │
└──────────────┴──────────────────────────────────┘
```

### 9.4 Reports Center

```
┌─────────────────────────────────────────┐
│ Reports              [PDF] [JSON]       │
├─────────────────────────────────────────┤
│ 🔍 Search...                            │
│ [All] [Critical] [High] [Medium] [Low]  │
├─────────────────────────────────────────┤
│ Report Card × N                         │
│ Title | Type badge | Risk | Severity    │
└─────────────────────────────────────────┘
```

### 9.5 Mobile Dashboard

```
┌─────────────────────┐
│ ☰  CyberShield  🔔  │
├─────────────────────┤
│   Security Score    │
│      ╭─────╮        │
│      │ 87  │        │
│      ╰─────╯        │
├─────────────────────┤
│ Quick Analysis      │
│ [URL][Email][Log]   │
├─────────────────────┤
│ Recent Alerts (3)   │
├─────────────────────┤
│ 🏠  🔍  🔔  🤖  ⚙  │ ← Tab bar
└─────────────────────┘
```

---

## 10. User Flows

### Flow A: Triage Suspicious URL

```mermaid
flowchart LR
    A[Dashboard Alert] --> B[Click URL Analyzer]
    B --> C[Paste / Drop URL]
    C --> D[Submit Analysis]
    D --> E[View Result Panel]
    E --> F{Risk Score}
    F -->|Critical| G[Export Report + Block IOC]
    F -->|Low| H[Archive + Close]
    G --> I[AI Assistant: Draft Summary]
```

### Flow B: Morning SOC Shift

```mermaid
flowchart TD
    A[Login] --> B[Dashboard Overview]
    B --> C[Review Live Alerts - Right Panel]
    C --> D[Check System Health]
    D --> E[Scan AI Recommendations]
    E --> F[Open Highest Severity Alert]
    F --> G[Run Targeted Analysis]
    G --> H[Generate Report for Leadership]
```

### Flow C: Incident Investigation

```mermaid
flowchart LR
    A[Log Alert] --> B[Log Analyzer]
    B --> C[Upload auth.log]
    C --> D[AI Classification]
    D --> E[Command Analyzer - correlated cmd]
    E --> F[File Analyzer - artifact]
    F --> G[Reports - Export JSON/PDF]
```

---

## 11. User Journeys

### Journey 1: First-Time Analyst (Student)

1. **Discover** — Lands on login, registers, sees onboarding tooltip on dashboard
2. **Explore** — Clicks URL Analyzer, tries a quick example, sees AI explanation
3. **Learn** — Opens AI Assistant, asks "Explain phishing indicators"
4. **Validate** — Compares result severity badges with dashboard threat distribution

### Journey 2: Senior SOC Operator (Daily)

1. **Orient** — Dashboard KPIs + right-panel alerts within 30 seconds
2. **Prioritize** — Filters reports by Critical, assigns via team workflow
3. **Investigate** — Chains log → command → file analysis
4. **Communicate** — AI Assistant drafts executive summary, exports PDF

### Journey 3: Mobile Responder (On-Call)

1. **Alert** — Push notification on mobile
2. **Assess** — Security score + alert severity on mobile dashboard
3. **Act** — Quick URL analysis from clipboard
4. **Escalate** — Opens full web app for deep investigation

---

## 12. Motion & Interaction

| Element | Animation | Duration |
|---------|-----------|----------|
| Page enter | Fade + slide up (Framer Motion) | 300ms |
| Stat cards | Staggered fade-in | 50ms delay each |
| Risk gauge | Radial fill on mount | 800ms ease-out |
| Alert pulse | Critical badge opacity pulse | 3s loop |
| Hover cards | Border glow `ring-cyber-blue/30` | 150ms |
| Button press | `scale-[0.99]` | instant |

---

## 13. Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| `<640px` | Single column, bottom nav, stacked panels |
| `640–1279px` | 2-col grids, hidden sidebar → hamburger |
| `≥1280px` | Full SOC layout with sidebar + right panel |
| `≥1536px` | 4-col stat grid, wider charts |

---

## 14. Accessibility

- WCAG 2.1 AA contrast on text (cyber-text on cyber-950 = 14.2:1)
- Severity never conveyed by color alone — always include text label
- Focus rings on all interactive elements
- Keyboard navigation for sidebar and modals
- `prefers-reduced-motion` respected for animations

---

## 15. SaaS Product Structure (Technical)

```
cybershield/
├── src/                          # Web app (Vite + React)
│   ├── components/
│   │   ├── analysis/             # Analyzer-specific UI
│   │   ├── auth/                 # Login, protected routes
│   │   ├── charts/               # Recharts wrappers
│   │   ├── layout/               # Shell, sidebar, panels
│   │   └── ui/                   # Design system primitives
│   ├── context/                  # Auth state
│   ├── data/                     # Mock data (→ API later)
│   ├── pages/                    # Route-level views
│   ├── services/                 # API layer
│   └── styles/                   # Global CSS + Tailwind
├── mobile/                       # Expo React Native companion
└── docs/                         # This design system
```

---

## 16. Implementation Phases (4-Week Plan)

| Week | Focus | Deliverables |
|------|-------|--------------|
| 1 | Design system + shell | Colors, components, AppShell, auth |
| 2 | Dashboard + analyzers | Charts, input/result panels, mock API |
| 3 | AI Assistant + Reports | Chat UI, export, filtering |
| 4 | Mobile + polish | Expo app, animations, responsive QA |

---

## 17. Component Hierarchy (React Tree)

```
App
├── AuthLayout → Login | Register | ForgotPassword
└── ProtectedRoute
    └── AppShell
        ├── Sidebar
        ├── TopBar
        ├── Outlet (pages)
        │   ├── DashboardPage
        │   │   ├── StatCard × 4
        │   │   ├── ThreatDistributionChart
        │   │   ├── RiskScoreChart
        │   │   ├── MonthlyThreatTrendChart
        │   │   ├── AnalysisVolumeChart
        │   │   ├── RiskHistoryChart
        │   │   ├── AIInsightsPanel
        │   │   ├── ActivityFeed
        │   │   └── SystemHealthPanel
        │   ├── AnalyzerPages → AnalysisInput + ResultPanel
        │   ├── AssistantPage
        │   ├── ReportsPage
        │   └── SettingsPage
        └── RightPanel (dashboard route)
```

---

*Document version 1.0 — AI CyberShield Enterprise Design Team*
