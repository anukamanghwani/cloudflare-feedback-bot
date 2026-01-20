-- D1 Database Schema for Feedback Table
-- Run this with: npx wrangler d1 execute feedback-db --local --file=./schema.sql

CREATE TABLE IF NOT EXISTS feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  source TEXT NOT NULL,
  text TEXT NOT NULL,
  date TEXT NOT NULL
);

-- Create index for faster date-based queries
CREATE INDEX IF NOT EXISTS idx_feedback_date ON feedback(date DESC);

-- Insert sample data (matching your mock data)
INSERT INTO feedback (source, text, date) VALUES
  ('GitHub', 'API authentication docs are unclear. I keep getting 401 errors.', '2026-01-20'),
  ('Discord', 'The dashboard takes over 10 seconds to load after the latest update.', '2026-01-20'),
  ('Email', 'Mobile layout is broken on Safari. Buttons overlap and I can''t submit forms.', '2026-01-19'),
  ('Community Forum', 'Rate limiting behavior is confusing. Not sure why requests are blocked.', '2026-01-19'),
  ('GitHub', 'Workers AI responses are inconsistent. Same prompt gives different results each time.', '2026-01-18'),
  ('Discord', 'Love the new analytics dashboard! Finally can see real-time metrics properly.', '2026-01-18'),
  ('Email', 'Billing page doesn''t show itemized charges. Hard to understand what I''m paying for.', '2026-01-17'),
  ('Community Forum', 'Cache purge takes too long. We need instant purge for production deployments.', '2026-01-17'),
  ('GitHub', 'WebSocket support documentation is outdated. Examples don''t work with new API.', '2026-01-16'),
  ('Discord', 'Feature request: Add support for cron triggers in Workers. Would be super useful!', '2026-01-16'),
  ('Email', 'Security headers configuration is confusing. Need better presets or templates.', '2026-01-15'),
  ('Community Forum', 'DDoS protection kicked in during legitimate traffic spike. Lost sales during Black Friday.', '2026-01-15'),
  ('GitHub', 'R2 storage API is amazing! Migration from S3 was seamless. Great work!', '2026-01-14'),
  ('Discord', 'Pages deployment failed with cryptic error. Need better error messages.', '2026-01-14'),
  ('Email', 'CDN cache is serving stale content even after purge. This is breaking our site.', '2026-01-13');
