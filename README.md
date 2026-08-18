# The Subreddit Vibe Check 📊

A premium, interactive web application that retrieves the hot posts of any subreddit, calculates overall community sentiment in real-time, and presents the results in a sleek, glassmorphic dashboard.

---

## 🚀 Features

*   **Real-time Sentiment Analysis**: Analyzes the titles of the hot posts in any subreddit client-side using the `sentiment` library (Natural Language Processing utilizing the AFINN-165 wordlist).
*   **Mood Split Distribution**: Displays positive, neutral, and negative sentiment ratios in a custom-coded color distribution progress bar.
*   **Vibe Index Gauge**: Custom circular SVG gauge indicating the average mood score (e.g. "Very Positive 🌟", "Friendly 🙂", "Neutral ☕", "Very Negative 🌋").
*   **Hype & Rage Highlights**: Highlights the post with the highest positive score (Hype) and the post with the lowest negative score (Rage).
*   **Filter & Search Stream**: Allows users to filter posts by sentiment category (Positive, Neutral, Negative) or perform an instant keyword search on titles.
*   **Offline Demo Mode**: Includes high-fidelity pre-curated fallback mock data (for `reactjs`, `gaming`, `funny`, and `programming`) in case of Reddit API rate limits.
*   **Premium Space-Dark UI**: A bespoke visual design utilizing CSS custom properties, glassmorphism card overlays, custom scrollbars, and a pulsing radar sweeping loader animation.

---

## 🛠️ The Technical Workaround (CORS & API Blockages)

### The Challenge
As of mid-2026, under their **"Responsible Builder Policy"**, Reddit permanently disabled unauthenticated access to the public `.json` endpoints (returning `403 Forbidden`). Additionally, they require a manual review and approval process to generate new API keys or credentials, making immediate developer portal authentication impossible.

### The Solution
To bypass these API restrictions and allow recruiters/reviewers to test the live application immediately without credentials:
1.  **RSS Atom XML Feed**: We query the public `.rss` feed endpoints (e.g., `/r/{subreddit}/hot/.rss`), which remain open for public RSS monitoring.
2.  **Sequential Fallback Strategies**:
    *   *Strategy 1*: Local Vite Proxy (queries the Vite dev server to bypass CORS, which works on local residential IP addresses).
    *   *Strategy 2*: Client-side `corsproxy.io` (routes through a browser CORS gateway).
    *   *Strategy 3*: `api.allorigins.win` (CORS-bypassing proxy fallback).
3.  **Atom XML Parser**: Detects if the response is XML-based and uses `window.DOMParser` inside the browser to extract the title, author, and permalinks.
4.  **Automatic Demo Fallback**: Gracefully shifts to preloaded mock datasets if Reddit's servers return a `429 (Too Many Requests)` rate-limit error.

---

## 💻 Tech Stack

*   **Core**: React (Vite template)
*   **Styling**: Custom Vanilla CSS (configured with design tokens and keyframe animations)
*   **NLP**: `sentiment` (client-side lexicon-based analyzer)
*   **XML Parsing**: Native browser `DOMParser`

---

## 🏃 Local Setup Instructions

Follow these steps to run the application on your machine:

### 1. Clone the repository and navigate to the directory
```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY.git
cd SubRedditAnalysis
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

### 4. Build for production
```bash
npm run build
```
The static, optimized build assets will be generated in the `dist` directory.
