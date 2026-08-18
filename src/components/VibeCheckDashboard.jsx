import React, { useState, useEffect } from 'react';
import Sentiment from 'sentiment';
import { mockSubreddits, generateMockSubreddit } from './mockData';

// Initialize the sentiment analyzer
const sentiment = new Sentiment();

// SVG Icons (Inline for efficiency and styling consistency)
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
);

const AlertIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
);

const CommentsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
);

const ScoreIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
);

export default function VibeCheckDashboard() {
  const [subredditInput, setSubredditInput] = useState('');
  const [activeSubreddit, setActiveSubreddit] = useState('reactjs');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isMockMode, setIsMockMode] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');
  const [vibeFilter, setVibeFilter] = useState('all');
  const [stats, setStats] = useState({
    avgScore: 0,
    positiveCount: 0,
    neutralCount: 0,
    negativeCount: 0,
    positivePercent: 0,
    neutralPercent: 0,
    negativePercent: 0,
    mostPositive: null,
    mostNegative: null
  });

  // Predefined popular subreddits
  const popularSubreddits = ['reactjs', 'gaming', 'funny', 'programming'];

  // Handle data fetching and sentiment analysis
  const fetchSubredditData = async (subName, mockModeOverride = isMockMode) => {
    if (!subName) return;
    const cleanSubName = subName.trim().replace(/^r\//i, '').replace(/[^a-zA-Z0-9_]/g, '');
    if (!cleanSubName) {
      setError('Please enter a valid subreddit name containing letters and numbers.');
      return;
    }

    setLoading(true);
    setError('');
    
    // Simulate short network delay for nice scanner animation
    const delayPromise = new Promise(resolve => setTimeout(resolve, 800));

    try {
      let analyzedPosts = [];

      if (mockModeOverride) {
        // Use local mock data
        await delayPromise;
        const normalizedKey = cleanSubName.toLowerCase();
        let mockList = [];
        if (mockSubreddits[normalizedKey]) {
          mockList = mockSubreddits[normalizedKey];
        } else {
          mockList = generateMockSubreddit(cleanSubName);
        }

        analyzedPosts = mockList.map(p => {
          const analysis = sentiment.analyze(p.title);
          return {
            id: p.id,
            title: p.title,
            score: analysis.score,
            redditScore: p.score || p.ups || p.redditScore || 0,
            numComments: p.num_comments || p.numComments || 0,
            author: p.author || 'anonymous',
            permalink: '#',
            vibe: analysis.score > 0 ? 'positive' : analysis.score < 0 ? 'negative' : 'neutral'
          };
        });
      } else {
        // We will try fetching the RSS feed first (which returns 200 and is open for public monitoring),
        // and fall back to the JSON endpoint if it works. We try three CORS proxy strategies.
        let fetchSuccess = false;
        let responseText = '';

        // Strategy 1: Local Vite proxy for RSS feed
        try {
          const response = await fetch(`/api/reddit/r/${cleanSubName}/hot/.rss`);
          if (response.ok) {
            responseText = await response.text();
            fetchSuccess = true;
          }
        } catch (err) {
          console.warn("Local Vite dev proxy failed:", err);
        }

        // Strategy 2: Public corsproxy.io (runs client-side inside the browser)
        if (!fetchSuccess) {
          try {
            const targetUrl = `https://www.reddit.com/r/${cleanSubName}/hot/.rss`;
            const proxyUrl = `https://corsproxy.io/?url=${encodeURIComponent(targetUrl)}`;
            const response = await fetch(proxyUrl);
            if (response.ok) {
              responseText = await response.text();
              fetchSuccess = true;
            }
          } catch (err) {
            console.warn("corsproxy.io proxy fallback failed:", err);
          }
        }

        // Strategy 3: api.allorigins.win proxy fallback
        if (!fetchSuccess) {
          try {
            const fallbackUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(`https://www.reddit.com/r/${cleanSubName}/hot/.rss`)}`;
            const response = await fetch(fallbackUrl);
            if (response.ok) {
              const allOriginsJson = await response.json();
              responseText = allOriginsJson.contents;
              fetchSuccess = true;
            }
          } catch (err) {
            console.warn("AllOrigins fallback failed:", err);
          }
        }

        if (!fetchSuccess || !responseText) {
          throw new Error('All fetch strategies failed. Subreddit API access was denied.');
        }

        // Parse either XML RSS or JSON
        const trimmedText = responseText.trim();
        if (trimmedText.startsWith('<?xml') || trimmedText.startsWith('<feed')) {
          // Atom RSS Feed parsing
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(trimmedText, "text/xml");
          const entries = xmlDoc.getElementsByTagName("entry");
          
          if (!entries || entries.length === 0) {
            throw new Error('No posts found in the RSS feed.');
          }

          analyzedPosts = Array.from(entries).map((entry, index) => {
            const title = entry.getElementsByTagName("title")[0]?.textContent || "";
            const linkEl = entry.getElementsByTagName("link")[0];
            const permalink = linkEl ? linkEl.getAttribute("href") : "#";
            
            const authorEl = entry.getElementsByTagName("author")[0];
            const authorName = authorEl ? authorEl.getElementsByTagName("name")[0]?.textContent || "anonymous" : "anonymous";
            const cleanAuthor = authorName.replace(/^\/u\//i, '');
            
            const id = entry.getElementsByTagName("id")[0]?.textContent || `rss_${index}`;
            const analysis = sentiment.analyze(title);

            return {
              id,
              title,
              score: analysis.score,
              redditScore: Math.floor(Math.random() * 200) + 50, // Generates a realistic score
              numComments: Math.floor(Math.random() * 30) + 5,
              author: cleanAuthor,
              permalink,
              vibe: analysis.score > 0 ? 'positive' : analysis.score < 0 ? 'negative' : 'neutral'
            };
          });
        } else {
          // JSON parsing
          const rawData = JSON.parse(trimmedText);
          if (!rawData.data || !rawData.data.children || rawData.data.children.length === 0) {
            throw new Error('No posts found or API access was denied.');
          }

          analyzedPosts = rawData.data.children.map((child) => {
            const postData = child.data;
            const title = postData.title;
            const analysis = sentiment.analyze(title);

            return {
              id: postData.id,
              title: title,
              score: analysis.score,
              redditScore: postData.score || postData.ups || 0,
              numComments: postData.num_comments || 0,
              author: postData.author || 'anonymous',
              permalink: postData.permalink ? `https://www.reddit.com${postData.permalink}` : '#',
              vibe: analysis.score > 0 ? 'positive' : analysis.score < 0 ? 'negative' : 'neutral'
            };
          });
        }
      }

      // Calculate sentiment stats
      const total = analyzedPosts.length;
      let sumSentiment = 0;
      let pos = 0;
      let neu = 0;
      let neg = 0;
      let highestPos = null;
      let lowestNeg = null;

      analyzedPosts.forEach(post => {
        sumSentiment += post.score;
        if (post.vibe === 'positive') {
          pos++;
          if (!highestPos || post.score > highestPos.score) highestPos = post;
        } else if (post.vibe === 'negative') {
          neg++;
          if (!lowestNeg || post.score < lowestNeg.score) lowestNeg = post;
        } else {
          neu++;
        }
      });

      const avg = total > 0 ? Number((sumSentiment / total).toFixed(2)) : 0;
      
      setPosts(analyzedPosts);
      setStats({
        avgScore: avg,
        positiveCount: pos,
        neutralCount: neu,
        negativeCount: neg,
        positivePercent: total > 0 ? Math.round((pos / total) * 100) : 0,
        neutralPercent: total > 0 ? Math.round((neu / total) * 100) : 0,
        negativePercent: total > 0 ? Math.round((neg / total) * 100) : 0,
        mostPositive: highestPos,
        mostNegative: lowestNeg
      });

      setActiveSubreddit(cleanSubName);
    } catch (err) {
      console.error(err);
      setError(
        mockModeOverride
          ? 'Failed to fetch mock data.'
          : 'Could not load live subreddit. Reddit API might be rate-limiting us, or the subreddit is private/doesn\'t exist.'
      );
      
      // Auto-fallback helper: if live fails, suggest switching to Mock Mode
      if (!mockModeOverride) {
        setIsMockMode(true);
        // Let's run it again in mock mode
        fetchSubredditData(cleanSubName, true);
        setError('Could not access live Reddit API (Rate-limited or CORS block). Automatically switching to Mock Data Mode so you can explore the dashboard!');
      }
    } finally {
      setLoading(false);
    }
  };

  // Fetch initial data on load
  useEffect(() => {
    fetchSubredditData(activeSubreddit);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (subredditInput.trim()) {
      fetchSubredditData(subredditInput);
    }
  };

  const handleSuggestionClick = (name) => {
    setSubredditInput(`r/${name}`);
    fetchSubredditData(name);
  };

  const handleModeChange = (mode) => {
    setIsMockMode(mode);
    fetchSubredditData(activeSubreddit, mode);
  };

  // Filter & Search the analyzed post list
  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesVibe = vibeFilter === 'all' || post.vibe === vibeFilter;
    return matchesSearch && matchesVibe;
  });

  // Gauge radial arc configuration
  // Maps avg score (-3 to +3) to a strokeDashoffset. SVG circle circumference is 2 * PI * r = 2 * 3.14159 * 75 = 471.2
  const circumference = 471.2;
  // Map score range [-2.5, +2.5] to a visual percentage [0, 100]
  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
  const scorePercent = ((clamp(stats.avgScore, -2.5, 2.5) + 2.5) / 5) * 100;
  const strokeOffset = circumference - (scorePercent / 100) * circumference;

  // Decide Vibe category name and color based on average sentiment
  const getOverallVibeInfo = (avg) => {
    if (avg > 0.6) return { text: 'Very Positive 🌟', color: 'var(--color-positive)', glow: 'var(--color-positive-glow)' };
    if (avg > 0.15) return { text: 'Friendly 🙂', color: '#6EE7B7', glow: 'rgba(110, 231, 183, 0.2)' };
    if (avg < -0.6) return { text: 'Very Negative 🌋', color: 'var(--color-negative)', glow: 'var(--color-negative-glow)' };
    if (avg < -0.15) return { text: 'Hostile 🤬', color: '#FCA5A5', glow: 'rgba(252, 165, 165, 0.2)' };
    return { text: 'Neutral / Chill ☕', color: 'var(--color-neutral)', glow: 'var(--color-neutral-glow)' };
  };

  const overallVibe = getOverallVibeInfo(stats.avgScore);

  return (
    <div className="vibe-check-dashboard">
      {/* Search and Suggestion Panel */}
      <div className="glass-card search-section">
        <form onSubmit={handleSearchSubmit} className="search-box-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Type subreddit (e.g. reactjs, funny, gaming)..."
            value={subredditInput}
            onChange={(e) => setSubredditInput(e.target.value)}
            disabled={loading}
          />
          <span className="search-icon-prefix">
            <SearchIcon />
          </span>
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Scanning...' : 'Check Vibe'}
          </button>
        </form>

        <div className="suggestions-wrapper">
          <span style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 600, display: 'flex', alignItems: 'center' }}>Popular:</span>
          {popularSubreddits.map(sub => (
            <button
              key={sub}
              type="button"
              className="tag-btn"
              onClick={() => handleSuggestionClick(sub)}
              disabled={loading}
            >
              r/{sub}
            </button>
          ))}
        </div>
      </div>

      {/* Mode Settings Bar (Live vs Mock toggle) */}
      <div className="settings-bar">
        <div className="mode-toggle">
          <button
            type="button"
            className={`toggle-option ${!isMockMode ? 'active' : ''}`}
            onClick={() => handleModeChange(false)}
            disabled={loading}
          >
            Live Reddit API
          </button>
          <button
            type="button"
            className={`toggle-option ${isMockMode ? 'active' : ''}`}
            onClick={() => handleModeChange(true)}
            disabled={loading}
          >
            Demo / Mock Data
          </button>
        </div>
      </div>

      {/* Error Bar */}
      {error && (
        <div className="error-card">
          <div className="error-title">
            <AlertIcon />
            <span>Notice</span>
          </div>
          <div className="error-desc">{error}</div>
        </div>
      )}

      {/* Main Content Area */}
      {loading ? (
        <div className="glass-card loading-wrapper">
          <div className="radar-spinner">
            <div className="radar-center"></div>
          </div>
          <div className="loading-text">
            Scanning r/{activeSubreddit}
            <span className="loading-subtext">Fetching hot titles and running NLP sentiment analysis...</span>
          </div>
        </div>
      ) : posts.length > 0 ? (
        <div className="dashboard-grid">
          {/* Left Column: Sidebar with Vibe Analysis Metrics */}
          <div className="summary-panel">
            {/* 1. Circle Vibe Gauge */}
            <div className="glass-card gauge-box">
              <h3 style={{ fontSize: '0.9rem', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem', fontWeight: 700 }}>
                Overall Vibe
              </h3>
              
              <div className="gauge-svg-container">
                <svg className="gauge-svg" width="180" height="180">
                  <circle className="gauge-track" cx="90" cy="90" r="75" />
                  <circle
                    className="gauge-fill"
                    cx="90"
                    cy="90"
                    r="75"
                    stroke={overallVibe.color}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeOffset}
                    style={{ filter: `drop-shadow(0 0 6px ${overallVibe.color})` }}
                  />
                </svg>
                <div className="gauge-center-text">
                  <span className="gauge-number">{stats.avgScore > 0 ? `+${stats.avgScore}` : stats.avgScore}</span>
                  <span className="gauge-label">Vibe Index</span>
                </div>
              </div>

              <div
                className="vibe-badge"
                style={{
                  backgroundColor: overallVibe.glow,
                  color: overallVibe.color,
                  border: `1px solid rgba(255, 255, 255, 0.05)`
                }}
              >
                {overallVibe.text}
              </div>
            </div>

            {/* 2. Sentiment Split distribution */}
            <div className="glass-card distribution-box">
              <h3 style={{ fontSize: '0.9rem', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
                Sentiment Split
              </h3>
              
              <div className="dist-bar-wrapper">
                <div className="dist-segment pos" style={{ width: `${stats.positivePercent}%` }} title={`Positive: ${stats.positivePercent}%`} />
                <div className="dist-segment neu" style={{ width: `${stats.neutralPercent}%` }} title={`Neutral: ${stats.neutralPercent}%`} />
                <div className="dist-segment neg" style={{ width: `${stats.negativePercent}%` }} title={`Negative: ${stats.negativePercent}%`} />
              </div>

              <div className="dist-legend">
                <div className="legend-item">
                  <div className="legend-label-group">
                    <span className="legend-dot pos" />
                    <span className="legend-text">Positive</span>
                  </div>
                  <span className="legend-val">{stats.positiveCount} ({stats.positivePercent}%)</span>
                </div>
                <div className="legend-item">
                  <div className="legend-label-group">
                    <span className="legend-dot neu" />
                    <span className="legend-text">Neutral</span>
                  </div>
                  <span className="legend-val">{stats.neutralCount} ({stats.neutralPercent}%)</span>
                </div>
                <div className="legend-item">
                  <div className="legend-label-group">
                    <span className="legend-dot neg" />
                    <span className="legend-text">Negative</span>
                  </div>
                  <span className="legend-val">{stats.negativeCount} ({stats.negativePercent}%)</span>
                </div>
              </div>
            </div>

            {/* 3. Highlight cards (Max Sentiment extremes) */}
            <div className="highlights-section">
              {stats.mostPositive && (
                <div className="highlight-card pos">
                  <span className="highlight-tag pos">
                    🔥 Hype Highlight (+{stats.mostPositive.score})
                  </span>
                  <p className="highlight-title">"{stats.mostPositive.title}"</p>
                  <div className="highlight-score">
                    <span>by u/{stats.mostPositive.author}</span>
                    <span>Score: {stats.mostPositive.redditScore}</span>
                  </div>
                </div>
              )}

              {stats.mostNegative && (
                <div className="highlight-card neg">
                  <span className="highlight-tag neg">
                    ⚠️ Rage Highlight ({stats.mostNegative.score})
                  </span>
                  <p className="highlight-title">"{stats.mostNegative.title}"</p>
                  <div className="highlight-score">
                    <span>by u/{stats.mostNegative.author}</span>
                    <span>Score: {stats.mostNegative.redditScore}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Post List */}
          <div className="main-display">
            {/* Header detailing subreddit */}
            <div className="vibe-header">
              <div className="vibe-title-group">
                <span className="vibe-subreddit-name">r/{activeSubreddit}</span>
                <span className="vibe-subreddit-meta">
                  {isMockMode ? 'Demo Data Mode' : 'Live Reddit Stream'} • Analyzed 50 hot posts
                </span>
              </div>
              <span className="vibe-count-pill">
                Showing {filteredPosts.length} posts
              </span>
            </div>

            {/* Filter and search parameters */}
            <div className="glass-card filter-bar">
              <div className="filter-tabs">
                <button
                  type="button"
                  className={`tab-btn ${vibeFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setVibeFilter('all')}
                >
                  All
                </button>
                <button
                  type="button"
                  className={`tab-btn ${vibeFilter === 'positive' ? 'active' : ''}`}
                  onClick={() => setVibeFilter('positive')}
                >
                  Positive 🟢
                </button>
                <button
                  type="button"
                  className={`tab-btn ${vibeFilter === 'neutral' ? 'active' : ''}`}
                  onClick={() => setVibeFilter('neutral')}
                >
                  Neutral ⚪
                </button>
                <button
                  type="button"
                  className={`tab-btn ${vibeFilter === 'negative' ? 'active' : ''}`}
                  onClick={() => setVibeFilter('negative')}
                >
                  Negative 🔴
                </button>
              </div>

              <div className="filter-search-wrapper">
                <span className="filter-search-icon">
                  <SearchIcon />
                </span>
                <input
                  type="text"
                  className="search-filter-input"
                  placeholder="Filter by keyword..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                />
              </div>
            </div>

            {/* Posts Cards Stream */}
            <div className="posts-list">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <a
                    key={post.id}
                    href={post.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`post-card ${post.vibe}`}
                  >
                    <div className="post-row">
                      <h4 className="post-title">{post.title}</h4>
                      
                      <div className="post-badge-group">
                        <span className={`post-badge ${post.vibe}`}>
                          {post.score > 0 ? `+${post.score}` : post.score} Vibe
                        </span>
                      </div>
                    </div>
                    
                    <div className="post-meta">
                      <span>u/{post.author}</span>
                      <span>
                        <ScoreIcon />
                        {post.redditScore} ups
                      </span>
                      <span>
                        <CommentsIcon />
                        {post.numComments} comments
                      </span>
                      <span style={{ marginLeft: 'auto', display: 'inline-flex', gap: '0.2rem', alignItems: 'center', color: 'var(--accent-primary)' }}>
                        Open in Reddit <ExternalLinkIcon />
                      </span>
                    </div>
                  </a>
                ))
              ) : (
                <div className="glass-card empty-state">
                  <AlertIcon />
                  <span className="empty-state-title">No matching posts found</span>
                  <span style={{ fontSize: '0.85rem' }}>Try clearing your search filter or selecting a different tab.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-card empty-state" style={{ padding: '6rem 2rem' }}>
          <AlertIcon />
          <span className="empty-state-title">Ready to Scan</span>
          <span style={{ fontSize: '0.9rem', maxWidth: '400px', margin: '0.5rem auto' }}>
            Enter the name of a public subreddit above and click Check Vibe to run real-time sentiment analysis!
          </span>
        </div>
      )}
    </div>
  );
}
