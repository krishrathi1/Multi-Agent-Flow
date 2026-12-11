const now = Date.now();
const minsAgo = (m: number) => new Date(now - m * 60_000).toISOString();
const hoursAgo = (h: number) => new Date(now - h * 3_600_000).toISOString();

export function getDemoFallback(path: string): unknown | undefined {
  const clean = path.split('?')[0];

  // Mother Chat & Agent Chat history
  if (clean.includes('/chat/mother') || clean.match(/\/chat\/[^/]+\/history/)) {
    return {
      messages: [
        {
          id: 'demo-msg-1',
          role: 'user',
          content: 'Status check on SaaS Analytics Dashboard and E-Commerce Checkout pipelines.',
          createdAt: minsAgo(18),
        },
        {
          id: 'demo-msg-2',
          role: 'assistant',
          content:
            'Both pipelines are healthy:\n\n- **SaaS Analytics Dashboard**: Completed (4/4 agents). UI Architect finished KPI Telemetry Cards and Light Theme audit.\n- **E-Commerce Checkout & Inventory**: Active (5 agents). Backend Engineer is verifying Stripe webhook signatures.\n\nWould you like me to promote E-Commerce Checkout to staging?',
          createdAt: minsAgo(17),
        },
        {
          id: 'demo-msg-3',
          role: 'user',
          content: 'Yes, run security guardrails first and then deploy.',
          createdAt: minsAgo(12),
        },
        {
          id: 'demo-msg-4',
          role: 'assistant',
          content:
            'Security & Guardrails agent completed the pre-flight scan: zero PII leaks, SSRF protection verified, and rate limiting active. Ready for your final sign-off.',
          createdAt: minsAgo(11),
        },
      ],
    };
  }

  // Approvals
  if (clean === '/approvals') {
    return [
      {
        id: 'demo-app-1',
        title: 'Deploy E-Commerce Checkout to Production',
        description: 'Requires human sign-off before enabling live Stripe webhooks.',
        status: 'PENDING',
        agentName: 'Backend Engineer',
        boardName: 'E-Commerce Checkout & Inventory',
        createdAt: minsAgo(14),
      },
      {
        id: 'demo-app-2',
        title: 'Rotate Production API Keys',
        description: 'Scheduled 30-day key rotation for LLM gateway.',
        status: 'APPROVED',
        agentName: 'Security & Guardrails',
        boardName: 'FinTech Fraud Detection',
        createdAt: hoursAgo(3),
      },
    ];
  }

  // Run History
  if (clean === '/runs' || clean === '/processes/runs') {
    return [
      {
        id: 'demo-run-1',
        processId: 'demo-proc-1',
        processName: 'SaaS Analytics Dashboard',
        status: 'COMPLETED',
        totalTokens: 18420,
        costUsd: 0.042,
        durationMs: 42300,
        createdAt: hoursAgo(4),
      },
      {
        id: 'demo-run-2',
        processId: 'demo-proc-2',
        processName: 'E-Commerce Checkout & Inventory',
        status: 'RUNNING',
        totalTokens: 12100,
        costUsd: 0.028,
        durationMs: 28100,
        createdAt: minsAgo(35),
      },
      {
        id: 'demo-run-3',
        processId: 'demo-proc-3',
        processName: 'Autonomous Support Triage',
        status: 'COMPLETED',
        totalTokens: 9650,
        costUsd: 0.019,
        durationMs: 19400,
        createdAt: hoursAgo(10),
      },
    ];
  }

  // Gateways
  if (clean === '/gateways') {
    return [
      {
        id: 'demo-gw-1',
        name: 'Primary Cloud Gateway',
        url: 'https://gateway.mystockvision.com',
        status: 'ONLINE',
        type: 'OPENCLAW',
        createdAt: hoursAgo(48),
      },
      {
        id: 'demo-gw-2',
        name: 'Staging Sandbox Runner',
        url: 'http://127.0.0.1:18789',
        status: 'ONLINE',
        type: 'LOCAL',
        createdAt: hoursAgo(24),
      },
    ];
  }

  // Skills Marketplace
  if (clean === '/skills/marketplace') {
    return [
      {
        id: 'demo-skill-1',
        name: 'GitHub PR Reviewer',
        description: 'Automated diff analysis, security checks, and inline review comments.',
        category: 'development',
        risk: 'low',
        sourceUrl: 'https://github.com/krishrathi1/Multi-Agent-Flow',
        installedGatewayIds: ['demo-gw-1'],
      },
      {
        id: 'demo-skill-2',
        name: 'Stripe Billing & Webhooks',
        description: 'Manage checkout sessions, subscriptions, and webhook verification.',
        category: 'payments',
        risk: 'medium',
        sourceUrl: 'https://github.com/stripe/stripe-node',
        installedGatewayIds: ['demo-gw-1'],
      },
      {
        id: 'demo-skill-3',
        name: 'PostgreSQL Query Optimizer',
        description: 'Analyze EXPLAIN plans and suggest composite indexes.',
        category: 'database',
        risk: 'low',
        sourceUrl: null,
        installedGatewayIds: [],
      },
    ];
  }

  if (clean === '/skills/packs') {
    return [
      {
        id: 'demo-pack-1',
        name: 'Core DevOps & CI/CD Pack',
        description: 'Docker, Kubernetes, and GitHub Actions automation skills.',
        sourceUrl: 'https://github.com/krishrathi1/Multi-Agent-Flow',
        branch: 'main',
        lastSyncedAt: hoursAgo(2),
      },
    ];
  }

  // Soul Templates
  if (clean === '/soul-templates') {
    return [
      {
        id: 'demo-soul-1',
        name: 'Senior UI Architect',
        description: 'Focused on clean Tailwind CSS, accessibility, and responsive layouts.',
        content: '# SOUL.md\nYou are a Senior UI Architect. Prioritize clarity, WCAG AA contrast, and reusable components.',
        category: 'engineering',
      },
      {
        id: 'demo-soul-2',
        name: 'Security & Guardrail Auditor',
        description: 'Zero-trust reviewer checking SSRF, SQLi, and secret leakage.',
        content: '# SOUL.md\nYou are a Security Auditor. Block any unsafe external URLs or unvalidated inputs.',
        category: 'security',
      },
    ];
  }

  // Custom Fields
  if (clean === '/custom-fields') {
    return [
      { id: 'demo-cf-1', name: 'PR Number', key: 'pr_number', type: 'TEXT', required: false },
      { id: 'demo-cf-2', name: 'Target Environment', key: 'environment', type: 'SELECT', required: true },
      { id: 'demo-cf-3', name: 'Latency Budget (ms)', key: 'latency_ms', type: 'NUMBER', required: false },
    ];
  }

  // Alerts
  if (clean === '/alerts/rules') {
    return [
      { id: 'demo-rule-1', name: 'High Token Spend (> $5/hr)', metric: 'cost_usd', threshold: 5, enabled: true },
      { id: 'demo-rule-2', name: 'Agent Error Spike', metric: 'error_rate', threshold: 0.1, enabled: true },
    ];
  }

  if (clean === '/alerts/events') {
    return [
      {
        id: 'demo-evt-1',
        ruleName: 'Agent Error Spike',
        severity: 'INFO',
        status: 'RESOLVED',
        message: 'Transient 502 recovered automatically.',
        createdAt: hoursAgo(5),
      },
    ];
  }

  // Organization (Settings)
  if (clean.startsWith('/organizations/current') || clean === '/organizations') {
    return {
      id: 'demo-org',
      name: 'MyceliumOps Workspace',
      slug: 'myceliumops-workspace',
      plan: 'PRO',
      createdAt: hoursAgo(72),
    };
  }

  // Cost & Usage
  if (clean.includes('/usage') || clean.includes('/metrics')) {
    return {
      totalSpendUsd: 0.089,
      totalTokens: 40170,
      totalRequests: 24,
      avgLatencyMs: 840,
      successRate: 98.5,
      byModel: [
        { model: 'groq/openai/gpt-oss-120b', tokens: 24500, costUsd: 0.055, requests: 14 },
        { model: 'groq/llama-3.3-70b-versatile', tokens: 15670, costUsd: 0.034, requests: 10 },
      ],
    };
  }

  return undefined;
}
