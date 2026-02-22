import { useState } from 'react';
import './index.css';

function App() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleGenerate = () => {
    if (!topic.trim()) return;
    setLoading(true);
    setResult(null);
    
    // Simulate AI generation delay
    setTimeout(() => {
      const generated = {
        title: `10 Proven Strategies to Master ${topic} in 2026`,
        description: `Looking to level up your knowledge on ${topic}? Discover the most effective techniques, expert tips, and action steps to dominate the field today.`,
        keywords: [topic.toLowerCase(), `${topic} guide`, `best ${topic} tips`, `how to learn ${topic}`, `${topic} tutorial`],
        slug: `/${topic.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}-complete-guide`,
        outline: [
          {
            title: `Introduction to ${topic}`,
            sub: [`Why ${topic} matters`, `Common misconceptions`]
          },
          {
            title: `Core Principles of ${topic}`,
            sub: [`The foundation`, `Tools you need`]
          },
          {
            title: `Advanced Strategies`,
            sub: [`Expert workflows`, `Common pitfalls to avoid`]
          },
          {
            title: `Conclusion`,
            sub: [`Summary`, `Call to action`]
          }
        ],
        density: [
          { keyword: topic.toLowerCase(), percentage: 2.5, status: 'optimal' },
          { keyword: 'guide', percentage: 1.2, status: 'optimal' },
          { keyword: 'tutorial', percentage: 0.8, status: 'warning' },
          { keyword: 'best', percentage: 4.1, status: 'danger' } // >3% is usually keyword stuffing
        ]
      };
      setResult(generated);
      setLoading(false);
    }, 2500);
  };

  return (
    <div className="app-container">
      <header>
        <h1>AI SEO Optimizer</h1>
        <p>Generate high-ranking blog titles, descriptions & outlines in seconds</p>
      </header>

      <main className="glass-panel">
        <section className="input-section">
          <div className="input-group">
            <label htmlFor="topic-input">Enter your blog topic or keyword:</label>
            <div className="input-wrapper">
              <input
                id="topic-input"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., React Performance Optimization"
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                disabled={loading}
              />
              <button 
                className="btn-generate" 
                onClick={handleGenerate}
                disabled={loading || !topic.trim()}
              >
                {loading ? <span className="loader"></span> : 'Generate SEO Data'}
              </button>
            </div>
          </div>
        </section>

        {result && (
          <section className="results-grid">
            <div className="result-card full-width">
              <div className="card-header">
                <div className="card-icon">🎯</div>
                <h3 className="card-title">SEO Title</h3>
              </div>
              <div className="card-content">
                <p className="highlight" style={{fontSize: '1.4rem'}}>{result.title}</p>
                <div style={{marginTop: '0.8rem', fontSize: '0.9rem', color: 'var(--text-muted)'}}>
                  Length: {result.title.length} chars (Optimal: 50-60)
                </div>
              </div>
            </div>

            <div className="result-card">
              <div className="card-header">
                <div className="card-icon">📝</div>
                <h3 className="card-title">Meta Description</h3>
              </div>
              <div className="card-content">
                <p>{result.description}</p>
                <div style={{marginTop: '0.8rem', fontSize: '0.9rem', color: 'var(--text-muted)'}}>
                  Length: {result.description.length} chars (Optimal: 150-160)
                </div>
              </div>
            </div>

            <div className="result-card">
              <div className="card-header">
                <div className="card-icon">🔑</div>
                <h3 className="card-title">Keywords</h3>
              </div>
              <div className="card-content tag-list">
                {result.keywords.map((kw, i) => (
                  <span key={i} className="tag">{kw}</span>
                ))}
              </div>
            </div>

            <div className="result-card">
              <div className="card-header">
                <div className="card-icon">🔗</div>
                <h3 className="card-title">URL Slug</h3>
              </div>
              <div className="card-content">
                <p className="slug-preview">yourblog.com{result.slug}</p>
              </div>
            </div>

            <div className="result-card">
              <div className="card-header">
                <div className="card-icon">📊</div>
                <h3 className="card-title">Keyword Density Checker</h3>
              </div>
              <div className="card-content">
                {result.density.map((item, i) => (
                  <div key={i} className="density-meter">
                    <div className="meter-label">
                      <span>{item.keyword}</span>
                      <span className={item.status === 'danger' ? 'highlight' : ''}>{item.percentage}%</span>
                    </div>
                    <div className="meter-track">
                      <div 
                        className={`meter-fill ${item.status}`} 
                        style={{width: `${Math.min(item.percentage * 10, 100)}%`}}
                      ></div>
                    </div>
                  </div>
                ))}
                <div style={{marginTop: '0.8rem', fontSize: '0.85rem', color: 'var(--text-muted)'}}>
                  Target density: 1% - 2.5% per keyword.
                </div>
              </div>
            </div>

            <div className="result-card full-width">
              <div className="card-header">
                <div className="card-icon">📋</div>
                <h3 className="card-title">Content Outline</h3>
              </div>
              <div className="card-content">
                <ol className="outline-list">
                  {result.outline.map((section, i) => (
                    <li key={i}>
                      <span style={{fontWeight: 600, fontSize: '1.1rem'}}>{section.title}</span>
                      <ul>
                        {section.sub.map((subItem, j) => (
                          <li key={j}>{subItem}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

          </section>
        )}
      </main>
    </div>
  );
}

export default App;
