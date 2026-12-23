export default function CurriculumVisualMockup({ variant }) {
  switch (variant) {
    case 'excel':
      return (
        <div className="da-mock da-mock-excel" aria-hidden="true">
          <div className="da-fx-bar">
            <span className="da-fx-label">fx</span>
            <code className="da-fx-code">=XLOOKUP(A2, Sales!A:A, Sales!D:D, 0)</code>
          </div>
          <div className="da-mock-kpis">
            <div className="da-kpi excel-kpi">
              <span className="da-kpi-lbl">Revenue</span>
              <strong>&#8377;48.2L</strong>
              <span className="da-kpi-up">+24.6%</span>
            </div>
            <div className="da-kpi excel-kpi">
              <span className="da-kpi-lbl">Orders</span>
              <strong>3,840</strong>
              <span className="da-kpi-up">+12.1%</span>
            </div>
            <div className="da-kpi excel-kpi">
              <span className="da-kpi-lbl">Avg Deal</span>
              <strong>&#8377;12.5K</strong>
              <span className="da-kpi-up">+8.4%</span>
            </div>
          </div>
          <div className="da-mock-split">
            <div className="da-mini-table">
              <div className="da-tr da-th"><span>Region</span><span>Q1</span><span>Q2</span><span>YoY</span></div>
              <div className="da-tr"><span>West</span><span>14.2L</span><span>18.6L</span><span className="t-green">+31%</span></div>
              <div className="da-tr"><span>North</span><span>11.8L</span><span>14.1L</span><span className="t-green">+19%</span></div>
              <div className="da-tr"><span>South</span><span>9.4L</span><span>11.9L</span><span className="t-green">+27%</span></div>
              <div className="da-tr"><span>East</span><span>7.1L</span><span>8.3L</span><span className="t-green">+17%</span></div>
            </div>
            <div className="da-mini-bars excel-bars">
              <span style={{ height: '48%' }}><i>Q1</i></span>
              <span style={{ height: '64%' }}><i>Q2</i></span>
              <span style={{ height: '58%' }}><i>Q3</i></span>
              <span style={{ height: '84%' }}><i>Q4</i></span>
              <span style={{ height: '96%' }}><i>Q1*</i></span>
            </div>
          </div>
        </div>
      );

    case 'sql':
      return (
        <div className="da-mock da-mock-sql" aria-hidden="true">
          <div className="da-code-pane">
            <div className="da-code-line"><span className="kw">SELECT</span> c.region, <span className="fn">SUM</span>(o.amount) <span className="kw">AS</span> revenue,</div>
            <div className="da-code-line">  <span className="fn">RANK</span>() <span className="kw">OVER</span> (<span className="kw">ORDER BY</span> <span className="fn">SUM</span>(o.amount) <span className="kw">DESC</span>) <span className="kw">AS</span> rnk</div>
            <div className="da-code-line"><span className="kw">FROM</span> orders o <span className="kw">INNER JOIN</span> customers c <span className="kw">ON</span> o.cid = c.id</div>
            <div className="da-code-line"><span className="kw">WHERE</span> o.year = <span className="num">2026</span> <span className="kw">GROUP BY</span> c.region <span className="kw">HAVING</span> <span className="fn">SUM</span>(o.amount) &gt; <span className="num">500000</span>;</div>
          </div>
          <div className="da-sql-result">
            <div className="da-sql-meta">
              <span className="da-dot-ok"></span>
              <span>4 rows returned in 18ms &middot; MySQL 8.0</span>
            </div>
            <div className="da-dark-table">
              <div className="da-dtr da-dth"><span>region</span><span>revenue</span><span>rnk</span></div>
              <div className="da-dtr"><span>West</span><span className="t-cyan">&#8377;18,40,000</span><span className="t-amber">#1</span></div>
              <div className="da-dtr"><span>North</span><span className="t-cyan">&#8377;14,92,500</span><span>#2</span></div>
              <div className="da-dtr"><span>South</span><span className="t-cyan">&#8377;12,18,000</span><span>#3</span></div>
            </div>
          </div>
        </div>
      );

    case 'python':
      return (
        <div className="da-mock da-mock-python" aria-hidden="true">
          <div className="da-nb-cell">
            <span className="da-nb-in">In [1]:</span>
            <div className="da-nb-code">
              <div><span className="py-kw">def</span> <span className="py-fn">revenue_summary</span>(records):</div>
              <div>&nbsp;&nbsp;clean = [r <span className="py-kw">for</span> r <span className="py-kw">in</span> records <span className="py-kw">if</span> r[<span className="py-str">&quot;amount&quot;</span>] &gt; <span className="py-num">0</span>]</div>
              <div>&nbsp;&nbsp;<span className="py-kw">return</span> <span className="py-fn">round</span>(<span className="py-fn">sum</span>(r[<span className="py-str">&quot;amount&quot;</span>] <span className="py-kw">for</span> r <span className="py-kw">in</span> clean), <span className="py-num">2</span>)</div>
            </div>
          </div>
          <div className="da-nb-cell">
            <span className="da-nb-in">In [2]:</span>
            <div className="da-nb-code">
              <div><span className="py-kw">import</span> pandas <span className="py-kw">as</span> pd, numpy <span className="py-kw">as</span> np</div>
              <div><span className="py-fn">revenue_summary</span>(load_csv(<span className="py-str">&quot;sales_2026.csv&quot;</span>))</div>
            </div>
          </div>
          <div className="da-nb-out">
            <span className="da-nb-out-lbl">Out [2]:</span>
            <span className="da-nb-out-val">4829450.75</span>
            <span className="da-nb-tag">Jupyter Kernel &middot; Python 3.12</span>
          </div>
        </div>
      );

    case 'pandas':
      return (
        <div className="da-mock da-mock-pandas" aria-hidden="true">
          <div className="da-mock-split pandas-split">
            <div className="da-mini-table">
              <div className="da-tr da-th"><span>city</span><span>orders</span><span>aov</span><span>churn</span></div>
              <div className="da-tr"><span>Bhopal</span><span>1,240</span><span>&#8377;2.4K</span><span className="t-green">4.1%</span></div>
              <div className="da-tr"><span>Indore</span><span>1,680</span><span>&#8377;2.9K</span><span className="t-green">3.6%</span></div>
              <div className="da-tr"><span>Pune</span><span>2,190</span><span>&#8377;3.4K</span><span className="t-amber">6.2%</span></div>
              <div className="da-tr"><span>Mumbai</span><span>3,050</span><span>&#8377;4.1K</span><span className="t-green">2.8%</span></div>
            </div>
            <div className="da-heatmap-box">
              <span className="da-hm-title">Correlation Matrix</span>
              <div className="da-heatmap">
                <span className="hm-4">1.0</span><span className="hm-3">0.8</span><span className="hm-2">0.4</span><span className="hm-1">-0.2</span>
                <span className="hm-3">0.8</span><span className="hm-4">1.0</span><span className="hm-3">0.6</span><span className="hm-1">-0.4</span>
                <span className="hm-2">0.4</span><span className="hm-3">0.6</span><span className="hm-4">1.0</span><span className="hm-2">0.2</span>
                <span className="hm-1">-0.2</span><span className="hm-1">-0.4</span><span className="hm-2">0.2</span><span className="hm-4">1.0</span>
              </div>
            </div>
          </div>
          <div className="da-pandas-foot">
            <span>df.shape: <strong>(104850, 14)</strong></span>
            <span>nulls_filled: <strong>100%</strong></span>
            <span>EDA: <strong>Ready</strong></span>
          </div>
        </div>
      );

    case 'dataviz':
      return (
        <div className="da-mock da-mock-viz" aria-hidden="true">
          <div className="da-viz-grid">
            <div className="da-viz-panel">
              <span className="da-viz-lbl">Regression Fit (Seaborn)</span>
              <svg viewBox="0 0 180 86" className="da-viz-svg">
                <line x1="14" y1="74" x2="170" y2="74" stroke="#CBD5E1" strokeWidth="1" />
                <line x1="14" y1="10" x2="14" y2="74" stroke="#CBD5E1" strokeWidth="1" />
                <line x1="20" y1="68" x2="162" y2="16" stroke="#FF7A00" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="28" cy="64" r="3.5" fill="#2563EB" />
                <circle cx="44" cy="54" r="3.5" fill="#2563EB" />
                <circle cx="62" cy="58" r="3.5" fill="#2563EB" />
                <circle cx="78" cy="44" r="3.5" fill="#2563EB" />
                <circle cx="98" cy="39" r="3.5" fill="#2563EB" />
                <circle cx="118" cy="28" r="3.5" fill="#2563EB" />
                <circle cx="136" cy="31" r="3.5" fill="#2563EB" />
                <circle cx="154" cy="19" r="3.5" fill="#2563EB" />
              </svg>
            </div>
            <div className="da-viz-panel">
              <span className="da-viz-lbl">Distribution (Matplotlib)</span>
              <div className="da-dist-bars">
                <span style={{ height: '24%' }}></span>
                <span style={{ height: '42%' }}></span>
                <span style={{ height: '68%' }}></span>
                <span style={{ height: '94%' }}></span>
                <span style={{ height: '82%' }}></span>
                <span style={{ height: '58%' }}></span>
                <span style={{ height: '36%' }}></span>
                <span style={{ height: '20%' }}></span>
              </div>
            </div>
          </div>
          <div className="da-viz-legend">
            <span><i className="leg-blue"></i> Actual Observations</span>
            <span><i className="leg-orange"></i> Trend Regression</span>
            <span><i className="leg-violet"></i> Skew / Quartiles</span>
          </div>
        </div>
      );

    case 'bi':
      return (
        <div className="da-mock da-mock-bi" aria-hidden="true">
          <div className="da-bi-slicers">
            <span className="is-sel">FY 2026</span>
            <span>All Regions</span>
            <span>Enterprise</span>
            <span className="da-bi-live"><i></i>Live DAX</span>
          </div>
          <div className="da-mock-kpis">
            <div className="da-kpi bi-kpi">
              <span className="da-kpi-lbl">Total Sales</span>
              <strong>&#8377;6.4 Cr</strong>
              <span className="da-kpi-up">+18.2%</span>
            </div>
            <div className="da-kpi bi-kpi">
              <span className="da-kpi-lbl">Net Margin</span>
              <strong>28.4%</strong>
              <span className="da-kpi-up">+3.1%</span>
            </div>
            <div className="da-kpi bi-kpi">
              <span className="da-kpi-lbl">Retention</span>
              <strong>92.7%</strong>
              <span className="da-kpi-up">+5.4%</span>
            </div>
          </div>
          <div className="da-bi-bottom">
            <div className="da-bi-chart">
              <span style={{ height: '46%' }}></span>
              <span style={{ height: '62%' }}></span>
              <span style={{ height: '55%' }}></span>
              <span style={{ height: '78%' }}></span>
              <span style={{ height: '72%' }}></span>
              <span style={{ height: '94%' }}></span>
            </div>
            <div className="da-donut-wrap">
              <div className="da-donut"><span>68%</span></div>
              <div className="da-donut-meta">
                <span><i className="leg-blue"></i>Power BI</span>
                <span><i className="leg-orange"></i>Tableau</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'etl':
      return (
        <div className="da-mock da-mock-etl" aria-hidden="true">
          <div className="da-etl-top">
            <span className="da-dag-pill">DAG: daily_sales_pipeline</span>
            <span className="da-dag-sched">Schedule: 0 2 * * *</span>
          </div>
          <div className="da-dag-flow">
            <div className="da-dag-node node-ok"><strong>Extract</strong><span>MySQL / CSV</span></div>
            <span className="da-dag-arrow"></span>
            <div className="da-dag-node node-run"><strong>Transform</strong><span>Pandas / SQL</span></div>
            <span className="da-dag-arrow"></span>
            <div className="da-dag-node node-ok"><strong>Load</strong><span>Warehouse</span></div>
          </div>
          <div className="da-etl-logs">
            <span><i className="da-dot-ok"></i> Airflow task extract_orders &mdash; SUCCESS (4.2s)</span>
            <span><i className="da-dot-ok"></i> SSIS clean_nulls &amp; dedupe &mdash; 104,850 rows</span>
            <span><i className="da-dot-ok"></i> Bi_refresh_trigger &mdash; Completed</span>
          </div>
        </div>
      );

    case 'genai':
      return (
        <div className="da-mock da-mock-genai" aria-hidden="true">
          <div className="da-ai-prompt">
            <span className="da-ai-role">YOU</span>
            <span>&ldquo;Find top churn drivers Q3 vs Q4 and generate SQL + KPI summary&rdquo;</span>
          </div>
          <div className="da-ai-reply">
            <div className="da-ai-head">
              <span className="da-ai-badge">Gen AI Copilot</span>
              <span>Insight Generated &middot; 0.8s</span>
            </div>
            <div className="da-ai-split">
              <div className="da-ai-bullets">
                <span>&bull; West zone churn dropped <strong>14.2%</strong></span>
                <span>&bull; Repeat buyers grew <strong>+22.8%</strong></span>
                <span>&bull; Auto-built SQL &amp; exec summary</span>
              </div>
              <div className="da-mini-bars ai-bars">
                <span style={{ height: '38%' }}></span>
                <span style={{ height: '58%' }}></span>
                <span style={{ height: '74%' }}></span>
                <span style={{ height: '92%' }}></span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'agentic':
    default:
      return (
        <div className="da-mock da-mock-agentic" aria-hidden="true">
          <div className="da-agent-hub">
            <div className="da-agent-core">LangChain Orchestrator</div>
            <div className="da-agent-grid">
              <div className="da-agent-pill p-blue"><span>SQL Agent</span><i>Queries DB</i></div>
              <div className="da-agent-pill p-violet"><span>EDA Agent</span><i>Finds Trends</i></div>
              <div className="da-agent-pill p-cyan"><span>BI Agent</span><i>Builds Charts</i></div>
              <div className="da-agent-pill p-orange"><span>Report Agent</span><i>Deploys App</i></div>
            </div>
          </div>
          <div className="da-agent-foot">
            <span className="da-dot-ok"></span>
            <span>Capstone Live &middot; Data Analytics + Gen AI + Agentic AI</span>
          </div>
        </div>
      );
  }
}
