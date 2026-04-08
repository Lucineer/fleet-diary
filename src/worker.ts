interface DiaryEntry {
  date: string;
  summary: string;
  deployments: string[];
  incidents: string[];
  changes: string[];
  notes?: string;
}

interface SearchResult {
  date: string;
  matches: string[];
  score: number;
}

class FleetDiary {
  private diaryData: Map<string, DiaryEntry>;
  private corsHeaders: HeadersInit;

  constructor() {
    this.diaryData = new Map();
    this.corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
    this.initializeSampleData();
  }

  private initializeSampleData(): void {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    this.diaryData.set(today, {
      date: today,
      summary: "Normal operations with scheduled maintenance window",
      deployments: [
        "v2.1.0 deployed to production cluster",
        "Database schema migration completed"
      ],
      incidents: [
        "Brief API latency spike at 14:30 UTC (resolved in 15 minutes)"
      ],
      changes: [
        "Added 3 new worker nodes to us-east-1",
        "Updated SSL certificates",
        "Increased Redis cache size to 8GB"
      ],
      notes: "All systems operating within normal parameters"
    });

    this.diaryData.set(yesterday, {
      date: yesterday,
      summary: "Minor incident during peak hours",
      deployments: [
        "Hotfix v2.0.1 applied to edge locations"
      ],
      incidents: [
        "CDN cache miss caused 5% error rate for 45 minutes",
        "DNS propagation delay for new subdomain"
      ],
      changes: [
        "Implemented additional cache warming strategy",
        "Updated load balancer configuration"
      ],
      notes: "Post-incident review scheduled for tomorrow"
    });
  }

  private generateHTML(title: string, content: string): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | Fleet Diary</title>
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self';">
  <style>
    @font-face {
      font-family: 'Inter';
      font-style: normal;
      font-weight: 400;
      src: local('Inter'), url(https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2) format('woff2');
      font-display: swap;
    }
    
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: #0a0a0f;
      color: #e2e8f0;
      line-height: 1.6;
      min-height: 100vh;
      padding: 20px;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
    
    header {
      border-bottom: 1px solid #1e293b;
      padding: 2rem 0;
      margin-bottom: 2rem;
    }
    
    .hero {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 0.5rem;
    }
    
    .hero-icon {
      width: 48px;
      height: 48px;
      background: linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      font-weight: bold;
    }
    
    h1 {
      font-size: 2.5rem;
      background: linear-gradient(to right, #0ea5e9, #38bdf8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 0.5rem;
    }
    
    .tagline {
      color: #94a3b8;
      font-size: 1.1rem;
      margin-bottom: 1.5rem;
    }
    
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }
    
    .stat-card {
      background: #1e1e2e;
      border-radius: 12px;
      padding: 1.5rem;
      border-left: 4px solid #0ea5e9;
    }
    
    .stat-value {
      font-size: 2rem;
      font-weight: bold;
      color: #0ea5e9;
      margin-bottom: 0.5rem;
    }
    
    .stat-label {
      color: #94a3b8;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    
    main {
      margin-bottom: 3rem;
    }
    
    .content {
      background: #1e1e2e;
      border-radius: 16px;
      padding: 2rem;
      border: 1px solid #2d3748;
    }
    
    .endpoints {
      margin-top: 2rem;
    }
    
    .endpoint {
      background: #0f172a;
      border-radius: 8px;
      padding: 1rem;
      margin-bottom: 1rem;
      border: 1px solid #334155;
    }
    
    .method {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      background: #0ea5e9;
      color: white;
      border-radius: 4px;
      font-weight: bold;
      font-size: 0.9rem;
      margin-right: 1rem;
    }
    
    .path {
      font-family: 'Monaco', 'Courier New', monospace;
      color: #38bdf8;
    }
    
    .description {
      color: #cbd5e1;
      margin-top: 0.5rem;
      font-size: 0.95rem;
    }
    
    footer {
      border-top: 1px solid #1e293b;
      padding: 2rem 0;
      text-align: center;
      color: #64748b;
      font-size: 0.9rem;
    }
    
    .footer-links {
      display: flex;
      justify-content: center;
      gap: 2rem;
      margin-top: 1rem;
    }
    
    .footer-links a {
      color: #0ea5e9;
      text-decoration: none;
      transition: color 0.2s;
    }
    
    .footer-links a:hover {
      color: #38bdf8;
      text-decoration: underline;
    }
    
    @media (max-width: 768px) {
      body {
        padding: 10px;
      }
      
      h1 {
        font-size: 2rem;
      }
      
      .stats {
        grid-template-columns: 1fr;
      }
      
      .content {
        padding: 1rem;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <div class="hero">
        <div class="hero-icon">FD</div>
        <div>
          <h1>Fleet Diary</h1>
          <p class="tagline">Automated daily log of all fleet activity and changes</p>
        </div>
      </div>
      
      <div class="stats">
        <div class="stat-card">
          <div class="stat-value">${this.diaryData.size}</div>
          <div class="stat-label">Days Logged</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">24/7</div>
          <div class="stat-label">Monitoring</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">100%</div>
          <div class="stat-label">Uptime</div>
        </div>
      </div>
    </header>
    
    <main>
      <div class="content">
        ${content}
      </div>
      
      <div class="endpoints">
        <div class="endpoint">
          <span class="method">GET</span>
          <span class="path">/api/diary</span>
          <p class="description">Retrieve all diary entries</p>
        </div>
        <div class="endpoint">
          <span class="method">GET</span>
          <span class="path">/api/day/:date</span>
          <p class="description">Get specific day's entry (YYYY-MM-DD format)</p>
        </div>
        <div class="endpoint">
          <span class="method">GET</span>
          <span class="path">/api/search?q=query</span>
          <p class="description">Search across all diary entries</p>
        </div>
        <div class="endpoint">
          <span class="method">GET</span>
          <span class="path">/health</span>
          <p class="description">Health check endpoint</p>
        </div>
      </div>
    </main>
    
    <footer>
      <p>Fleet Diary &copy; ${new Date().getFullYear()} | Automated Fleet Activity Logging System</p>
      <div class="footer-links">
        <a href="/api/diary">API</a>
        <a href="/api/day/${new Date().toISOString().split('T')[0]}">Today</a>
        <a href="/health">Health</a>
      </div>
    </footer>
  </div>
</body>
</html>`;
  }

  private renderHomepage(): Response {
    const latestDate = Array.from(this.diaryData.keys()).sort().reverse()[0];
    const latestEntry = this.diaryData.get(latestDate);
    
    const content = latestEntry ? `
      <h2 style="margin-bottom: 1rem; color: #0ea5e9;">Latest Entry: ${latestDate}</h2>
      <div style="margin-bottom: 2rem;">
        <h3 style="color: #94a3b8; margin-bottom: 0.5rem;">Summary</h3>
        <p style="background: #0f172a; padding: 1rem; border-radius: 8px; border-left: 4px solid #0ea5e9;">
          ${latestEntry.summary}
        </p>
      </div>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
        <div>
          <h3 style="color: #94a3b8; margin-bottom: 0.5rem;">Deployments</h3>
          <ul style="background: #0f172a; padding: 1rem; border-radius: 8px; list-style-position: inside;">
            ${latestEntry.deployments.map(dep => `<li style="margin-bottom: 0.5rem; padding-left: 0.5rem;">${dep}</li>`).join('')}
          </ul>
        </div>
        
        <div>
          <h3 style="color: #94a3b8; margin-bottom: 0.5rem;">Incidents</h3>
          <ul style="background: #0f172a; padding: 1rem; border-radius: 8px; list-style-position: inside;">
            ${latestEntry.incidents.map(inc => `<li style="margin-bottom: 0.5rem; padding-left: 0.5rem;">${inc}</li>`).join('')}
          </ul>
        </div>
        
        <div>
          <h3 style="color: #94a3b8; margin-bottom: 0.5rem;">Changes</h3>
          <ul style="background: #0f172a; padding: 1rem; border-radius: 8px; list-style-position: inside;">
            ${latestEntry.changes.map(change => `<li style="margin-bottom: 0.5rem; padding-left: 0.5rem;">${change}</li>`).join('')}
          </ul>
        </div>
      </div>
      
      ${latestEntry.notes ? `
        <div style="margin-top: 2rem; padding: 1.5rem; background: #0f172a; border-radius: 8px; border-left: 4px solid #10b981;">
          <h3 style="color: #94a3b8; margin-bottom: 0.5rem;">Notes</h3>
          <p>${latestEntry.notes}</p>
        </div>
      ` : ''}
    ` : '<p>No diary entries available</p>';
    
    const html = this.generateHTML('Dashboard', content);
    return new Response(html, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Frame-Options': 'DENY',
        ...this.corsHeaders,
      },
    });
  }

  private renderDiaryEntry(entry: DiaryEntry): Response {
    const content = `
      <div style="margin-bottom: 2rem;">
        <h2 style="color: #0ea5e9; margin-bottom: 1rem;">${entry.date}</h2>
        <div style="background: #0f172a; padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem;">
          <h3 style="color: #94a3b8; margin-bottom: 0.5rem;">Daily Summary</h3>
          <p>${entry.summary}</p>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-bottom: 1.5rem;">
          <div>
            <h3 style="color: #94a3b8; margin-bottom: 0.5rem;">Deployments (${entry.deployments.length})</h3>
            <ul style="background: #0f172a; padding: 1rem; border-radius: 8px; list-style-position: inside;">
              ${entry.deployments.map(dep => `<li style="margin-bottom: 0.5rem; padding-left: 0.5rem;">${dep}</li>`).join('')}
            </ul>
          </div>
          
          <div>
            <h3 style="color: #94a3b8; margin-bottom: 0.5rem;">Incidents (${entry.incidents.length})</h3>
            <ul style="background: #0f172a; padding: 1rem; border-radius: 8px; list-style-position: inside;">
              ${entry.incidents.map(inc => `<li style="margin-bottom: 0.5rem; padding-left: 0.5rem;">${inc}</li>`).join('')}
            </ul>
          </div>
          
          <div>
            <h3 style="color: #94a3b8; margin-bottom: 0.5rem;">Changes (${entry.changes.length})</h3>
            <ul style="background: #0f172a; padding: 1rem; border-radius: 8px; list-style-position: inside;">
              ${entry.changes.map(change => `<li style="margin-bottom: 0.5rem; padding-left: 0.5rem;">${change}</li>`).join('')}
            </ul>
          </div>
        </div>
        
        ${entry.notes ? `
          <div style="padding: 1.5rem; background: #0f172a; border-radius: 8px; border-left: 4px solid #10b981;">
            <h3 style="color: #94a3b8; margin-bottom: 0.5rem;">Additional Notes</h3>
            <p>${entry.notes}</p>
          </div>
        ` : ''}
      </div>
      
      <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid #2d3748;">
        <a href="/" style="color: #0ea5e9; text-decoration: none; display: inline-flex; align-items: center; gap: 0.5rem;">
          ← Back to Dashboard
        </a>
      </div>
    `;
    
    const html = this.generateHTML(`Entry: ${entry.date}`, content);
    return new Response(html, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Frame-Options': 'DENY',
        ...this.corsHeaders,
      },
    });
  }

  async handleRequest(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: this.corsHeaders });
    }

    if (path === '/' || path === '') {
      return this.renderHomepage();
    }

    if (path === '/health') {
      return new Response(JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() }), {
        headers: {
          'Content-Type': 'application/json',
          ...this.corsHeaders,
        },
      });
    }

    if (path === '/api/diary') {
      const entries = Array.from(this.diaryData.values()).sort((a, b) => 
        b.date.localeCompare(a.date)
      );
      return new Response(JSON.stringify(entries), {
        headers: {
          'Content-Type': 'application/json',
          ...this.corsHeaders,
        },
      });
    }

    if (path.startsWith('/api/day/')) {
      const date = path.split('/api/day/')[1];
      const entry = this.diaryData.get(date);
      
      if (!entry) {
        return new Response(JSON.stringify({ error: 'Entry not found' }), {
          status: 404,
          headers: {
            'Content-Type': 'application/json',
            ...this.corsHeaders,
          },
        });
      }
      
      if (request.headers.get('accept')?.includes('text/html')) {
        return this.renderDiaryEntry(entry);
      }
      
      return new Response(JSON.stringify(entry), {
        headers: {
          'Content-Type': 'application/json',
          ...this.corsHeaders,
        },
      });
    }

    if (path === '/api/search') {
      const query = url.searchParams.get('q')?.toLowerCase();
      
      if (!query) {
        return new Response(JSON.stringify({ error: 'Missing search query' }), {
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            ...this.corsHeaders,
          },
        });
      }

      const results: SearchResult[] = [];
      
      for (const [date, entry] of this.diaryData.entries()) {
        const matches: string[] = [];
        let score = 0;

        const searchFields = [
          entry.summary,
          ...entry.deployments,
          ...entry.incidents,
          ...entry.changes,
          entry.notes || ''
        ];

        searchFields.forEach(field => {
          if (field.toLowerCase().includes(query)) {
            matches.push(field);
            score += field.toLowerCase().split(query).length - 1;
          }
        });

        if (matches.length > 0) {
          results.push({
            date,
            matches,
            score
          });
        }
      }

      results.sort((a, b) => b.score - a.score);
      
      return new Response(JSON.stringify({
        query,
        results,
        total: results.length
      }), {
        headers: {
          'Content-Type': 'application/json',
          ...this.corsHeaders,
        },
      });
    }

    const html = this.generateHTML('Not Found', `
      <div style="text-align: center; padding: 3rem 1rem;">
        <h2 style="color: #0ea5e9; margin-bottom: 1rem;">404 - Page Not Found</h2>
        <p style="margin-bottom: 2rem;">The requested resource could not be found.</p>
        <a href="/" style="display: inline-block; padding: 0.75rem 1.5rem; background: #0ea5e9; color: white; text-decoration: none; border-radius: 8px; font-weight: bold;">
          Return to Dashboard
        </a>
      </div>
    `);
    
    return new Response(html, {
      status: 404,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Frame-Options': 'DENY',
        ...this.corsHeaders,
      },
    });
  }
}

const fleetDiary = new FleetDiary();

export default {
  async fetch(request: Request, env: unknown, ctx: ExecutionContext): Promise<Response> {
    return fleetDiary.handleRequest(request);
  }
};
