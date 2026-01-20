/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

interface Env {
  AI: any;
  DB: D1Database;
}

interface Feedback {
  id: number;
  source: string;
  text: string;
  date: string;
}

const mockFeedback: Feedback[] = [
	{
	  id: 1,
	  source: "GitHub",
	  text: "API authentication docs are unclear. I keep getting 401 errors.",
	  date: "2026-01-20",
	},
	{
	  id: 2,
	  source: "Discord",
	  text: "The dashboard takes over 10 seconds to load after the latest update.",
	  date: "2026-01-20",
	},
	{
	  id: 3,
	  source: "Email",
	  text: "Mobile layout is broken on Safari. Buttons overlap and I can’t submit forms.",
	  date: "2026-01-20",
	},
	{
	  id: 4,
	  source: "Community Forum",
	  text: "Rate limiting behavior is confusing. Not sure why requests are blocked.",
	  date: "2026-01-19",
	},
	{
	  id: 5,
	  source: "GitHub",
	  text: "Workers AI responses are inconsistent. Same prompt gives different results each time.",
	  date: "2026-01-18",
	},
	{
	  id: 6,
	  source: "Discord",
	  text: "Love the new analytics dashboard! Finally can see real-time metrics properly.",
	  date: "2026-01-18",
	},
	{
	  id: 7,
	  source: "Email",
	  text: "Billing page doesn't show itemized charges. Hard to understand what I'm paying for.",
	  date: "2026-01-17",
	},
	{
	  id: 8,
	  source: "Community Forum",
	  text: "Cache purge takes too long. We need instant purge for production deployments.",
	  date: "2026-01-17",
	},
	{
	  id: 9,
	  source: "GitHub",
	  text: "WebSocket support documentation is outdated. Examples don't work with new API.",
	  date: "2026-01-16",
	},
	{
	  id: 10,
	  source: "Discord",
	  text: "Feature request: Add support for cron triggers in Workers. Would be super useful!",
	  date: "2026-01-16",
	},
	{
	  id: 11,
	  source: "Email",
	  text: "Security headers configuration is confusing. Need better presets or templates.",
	  date: "2026-01-15",
	},
	{
	  id: 12,
	  source: "Community Forum",
	  text: "DDoS protection kicked in during legitimate traffic spike. Lost sales during Black Friday.",
	  date: "2026-01-15",
	},
	{
	  id: 13,
	  source: "GitHub",
	  text: "R2 storage API is amazing! Migration from S3 was seamless. Great work!",
	  date: "2026-01-14",
	},
	{
	  id: 14,
	  source: "Discord",
	  text: "Pages deployment failed with cryptic error. Need better error messages.",
	  date: "2026-01-14",
	},
	{
	  id: 15,
	  source: "Email",
	  text: "CDN cache is serving stale content even after purge. This is breaking our site.",
	  date: "2026-01-13",
	},
  ];

function getHTML() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Cloudflare Feedback Dashboard</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      background: #0f1419;
      min-height: 100vh;
      padding: 2rem;
      color: #e5e7eb;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    header {
      text-align: center;
      margin-bottom: 2rem;
      animation: fadeInDown 0.6s ease-out;
    }

    h1 {
      font-size: 2rem;
      font-weight: 600;
      color: #fff;
      letter-spacing: -0.02em;
    }

    .cloudflare-orange {
      color: #F6821F;
    }

    .subtitle {
      font-size: 1rem;
      color: #9ca3af;
      text-align: center;
      margin-top: -1.5rem;
      margin-bottom: 2rem;
    }

    .main-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      margin-bottom: 2rem;
    }

    @media (max-width: 968px) {
      .main-grid {
        grid-template-columns: 1fr;
      }
    }

    .card {
      background: #1a1f2e;
      border: 1px solid #2d3748;
      border-radius: 8px;
      padding: 2rem;
      box-shadow: 0 4px 6px rgba(0,0,0,0.3);
      animation: fadeInUp 0.6s ease-out;
    }

    .card h2 {
      font-size: 1.25rem;
      margin-bottom: 1.5rem;
      color: #fff;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .feedback-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      max-height: 500px;
      overflow-y: auto;
      padding-right: 0.5rem;
    }

    .feedback-list::-webkit-scrollbar {
      width: 6px;
    }

    .feedback-list::-webkit-scrollbar-track {
      background: #0f1419;
      border-radius: 10px;
    }

    .feedback-list::-webkit-scrollbar-thumb {
      background: #F6821F;
      border-radius: 10px;
    }

    .feedback-item {
      background: #0f1419;
      padding: 1rem;
      border-radius: 6px;
      border-left: 3px solid #2d3748;
      transition: all 0.3s ease;
      animation: slideIn 0.4s ease-out;
      border: 1px solid #2d3748;
    }

    .feedback-item:hover {
      border-left-color: #F6821F;
      border-color: #374151;
      background: #1a1f2e;
      transform: translateX(2px);
    }

    .feedback-item.highlighted {
      background: #2d1f14;
      border-left-color: #F6821F;
      border-color: #F6821F;
      box-shadow: 0 0 0 1px rgba(246, 130, 31, 0.3);
    }

    .feedback-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.75rem;
      gap: 0.5rem;
    }

    .feedback-source {
      display: inline-block;
      font-size: 0.7rem;
      font-weight: 600;
      padding: 0.25rem 0.6rem;
      border-radius: 4px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .feedback-date {
      font-size: 0.75rem;
      color: #6b7280;
      white-space: nowrap;
    }

    .source-github {
      background: rgba(148, 163, 184, 0.2);
      color: #94a3b8;
      border: 1px solid #475569;
    }

    .source-discord {
      background: rgba(88, 101, 242, 0.2);
      color: #818cf8;
      border: 1px solid #5865F2;
    }

    .source-email {
      background: rgba(239, 68, 68, 0.2);
      color: #f87171;
      border: 1px solid #dc2626;
    }

    .source-community-forum {
      background: rgba(34, 197, 94, 0.2);
      color: #4ade80;
      border: 1px solid #16a34a;
    }

    .feedback-text {
      color: #d1d5db;
      line-height: 1.6;
      font-size: 0.95rem;
    }

    .chat-container {
      display: flex;
      flex-direction: column;
      height: 500px;
    }

    .chat-messages {
      flex: 1;
      overflow-y: auto;
      margin-bottom: 1rem;
      padding-right: 0.5rem;
    }

    .chat-messages::-webkit-scrollbar {
      width: 6px;
    }

    .chat-messages::-webkit-scrollbar-track {
      background: #0f1419;
      border-radius: 10px;
    }

    .chat-messages::-webkit-scrollbar-thumb {
      background: #F6821F;
      border-radius: 10px;
    }

    .message {
      margin-bottom: 1rem;
      animation: slideIn 0.3s ease-out;
    }

    .message-user {
      text-align: right;
    }

    .message-content {
      display: inline-block;
      padding: 0.75rem 1rem;
      border-radius: 12px;
      max-width: 80%;
    }

    .message-user .message-content {
      background: #F6821F;
      color: white;
    }

    .message-assistant .message-content {
      background: #0f1419;
      color: #d1d5db;
      border: 1px solid #2d3748;
    }

    .message-label {
      font-size: 0.7rem;
      color: #6b7280;
      margin-bottom: 0.25rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .cited-ids {
      margin-top: 0.5rem;
      font-size: 0.85rem;
      color: #F6821F;
      font-weight: 600;
    }

    .chat-input-container {
      display: flex;
      gap: 0.5rem;
    }

    .chat-input {
      flex: 1;
      padding: 0.75rem 1rem;
      border: 1px solid #2d3748;
      border-radius: 6px;
      font-size: 0.95rem;
      background: #0f1419;
      color: #e5e7eb;
      transition: all 0.2s ease;
    }

    .chat-input::placeholder {
      color: #6b7280;
    }

    .chat-input:focus {
      outline: none;
      border-color: #F6821F;
      box-shadow: 0 0 0 3px rgba(246, 130, 31, 0.1);
    }

    .send-btn {
      padding: 0.75rem 1.5rem;
      background: #F6821F;
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .send-btn:hover {
      background: #e07318;
      box-shadow: 0 4px 12px rgba(246, 130, 31, 0.3);
    }

    .send-btn:active {
      transform: translateY(0);
    }

    .send-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .loading {
      display: inline-block;
      width: 12px;
      height: 12px;
      border: 2px solid #ffffff;
      border-top-color: transparent;
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
    }

    .quick-questions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    .quick-question {
      padding: 0.5rem 1rem;
      background: #0f1419;
      border: 1px solid #2d3748;
      border-radius: 6px;
      font-size: 0.85rem;
      color: #d1d5db;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .quick-question:hover {
      background: #F6821F;
      color: white;
      border-color: #F6821F;
    }

    @keyframes fadeInDown {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateX(-10px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    .empty-state {
      text-align: center;
      color: #6b7280;
      padding: 2rem;
    }

    .empty-state-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
      opacity: 0.5;
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1><span class="cloudflare-orange">Cloudflare</span> Feedback Dashboard</h1>
    </header>
    <p class="subtitle">AI-Powered Customer Insights</p>

    <div class="main-grid">
      <div class="card">
        <h2>Recent Feedback</h2>
        <div class="feedback-list" id="feedbackList">
          <div class="empty-state">
            <p>Loading feedback...</p>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>AI Assistant</h2>
        <div class="chat-container">
          <div class="quick-questions">
            <button class="quick-question" onclick="askQuestion('What are the most common issues?')">
              Most common issues?
            </button>
            <button class="quick-question" onclick="askQuestion('Which feedback needs urgent attention?')">
              Urgent items?
            </button>
            <button class="quick-question" onclick="askQuestion('Summarize this week')">
              Weekly summary
            </button>
          </div>
          <div class="chat-messages" id="chatMessages">
            <div class="empty-state">
              <p>Ask me anything about your feedback</p>
            </div>
          </div>
          <div class="chat-input-container">
            <input 
              type="text" 
              class="chat-input" 
              id="chatInput" 
              placeholder="Ask about feedback trends, issues, or specific items..."
              onkeypress="if(event.key==='Enter') sendMessage()"
            />
            <button class="send-btn" id="sendBtn" onclick="sendMessage()">Send</button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <script>
    let feedbackData = [];

    // Load feedback on page load
    async function loadFeedback() {
      try {
        const response = await fetch('/feedback');
        const data = await response.json();
        feedbackData = data.feedback;
        renderFeedback(feedbackData);
      } catch (error) {
        console.error('Error loading feedback:', error);
        document.getElementById('feedbackList').innerHTML = 
          '<div class="empty-state"><p>Error loading feedback</p></div>';
      }
    }

    function renderFeedback(feedback, highlightIds = []) {
      const feedbackList = document.getElementById('feedbackList');
      
      if (feedback.length === 0) {
        feedbackList.innerHTML = 
          '<div class="empty-state"><p>No feedback yet</p></div>';
        return;
      }

      feedbackList.innerHTML = feedback.map(item => {
        const sourceClass = 'source-' + item.source.toLowerCase().replace(/\\s+/g, '-');
        const isHighlighted = highlightIds.includes(item.id);
        
        const formattedDate = new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        
        return \`
          <div class="feedback-item \${isHighlighted ? 'highlighted' : ''}" id="feedback-\${item.id}">
            <div class="feedback-header">
              <span class="feedback-source \${sourceClass}">\${item.source}</span>
              <span class="feedback-date">\${formattedDate}</span>
            </div>
            <div class="feedback-text">\${item.text}</div>
          </div>
        \`;
      }).join('');
    }

    async function sendMessage() {
      const input = document.getElementById('chatInput');
      const question = input.value.trim();
      
      if (!question) return;

      input.value = '';
      const sendBtn = document.getElementById('sendBtn');
      sendBtn.disabled = true;
      sendBtn.innerHTML = '<span class="loading"></span>';

      addMessage('user', question);

      try {
        const response = await fetch('/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question })
        });

        const data = await response.json();
        
        // Try to parse JSON response from AI
        let answer = data.answer;
        let citedIds = [];
        
        try {
          const jsonMatch = answer.match(/\\{[^}]*"summary"[^}]*\\}/s) || 
                           answer.match(/\\{[^}]*"answer"[^}]*\\}/s) ||
                           answer.match(/\\{.*\\}/s);
          
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            answer = parsed.answer || parsed.summary || answer;
            citedIds = parsed.cited_ids || [];
          }
        } catch (e) {
          // If JSON parsing fails, use the raw answer
        }

        addMessage('assistant', answer, citedIds);
        
        // Highlight cited feedback items
        if (citedIds.length > 0) {
          renderFeedback(feedbackData, citedIds);
          
          // Scroll to first cited item
          setTimeout(() => {
            const firstCited = document.getElementById(\`feedback-\${citedIds[0]}\`);
            if (firstCited) {
              firstCited.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }, 100);
        }
      } catch (error) {
        console.error('Error:', error);
        addMessage('assistant', 'Sorry, I encountered an error. Please try again.');
      }

      sendBtn.disabled = false;
      sendBtn.innerHTML = 'Send';
    }

    function addMessage(role, content, citedIds = []) {
      const chatMessages = document.getElementById('chatMessages');
      
      // Remove empty state if it exists
      const emptyState = chatMessages.querySelector('.empty-state');
      if (emptyState) {
        emptyState.remove();
      }

      const messageDiv = document.createElement('div');
      messageDiv.className = \`message message-\${role}\`;
      
      const label = role === 'user' ? 'You' : 'AI Assistant';
      let citedIdsHTML = '';
      
      if (citedIds.length > 0) {
        citedIdsHTML = \`<div class="cited-ids">References: #\${citedIds.join(', #')}</div>\`;
      }
      
      messageDiv.innerHTML = \`
        <div class="message-label">\${label}</div>
        <div class="message-content">\${content}\${citedIdsHTML}</div>
      \`;
      
      chatMessages.appendChild(messageDiv);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function askQuestion(question) {
      document.getElementById('chatInput').value = question;
      sendMessage();
    }

    // Load feedback when page loads
    loadFeedback();
  </script>
</body>
</html>`;
}
  
  export default {
	async fetch(request, env, ctx): Promise<Response> {
	  const url = new URL(request.url);
  
	  // GET /feedback → return all feedback from D1
	  if (url.pathname === "/feedback") {
		try {
		  // Query feedback from D1 database, ordered by date descending
		  const { results } = await env.DB.prepare(
			"SELECT id, source, text, date FROM feedback ORDER BY date DESC"
		  ).all();
		  
		  // Return D1 results, fallback to mock data if query fails
		  const feedback = results && results.length > 0 
			? results as unknown as Feedback[]
			: mockFeedback;

		  return new Response(
			JSON.stringify({ feedback }),
			{
			  headers: { 
				"Content-Type": "application/json",
				"Access-Control-Allow-Origin": "*"
			  },
			}
		  );
		} catch (error) {
		  // If D1 is not available, fall back to mock data
		  console.error("D1 query failed, using mock data:", error);
		  return new Response(
			JSON.stringify({ feedback: mockFeedback }),
			{
			  headers: { 
				"Content-Type": "application/json",
				"Access-Control-Allow-Origin": "*"
			  },
			}
		  );
		}
	  }
  
  // POST /chat → AI-powered feedback analysis
  if (url.pathname === "/chat" && request.method === "POST") {
	const body = (await request.json()) as { question: string };
	const question = body.question;

	// Fetch feedback from D1 to build AI prompt
	let feedbackData: Feedback[] = mockFeedback;
	try {
	  const { results } = await env.DB.prepare(
		"SELECT id, source, text, date FROM feedback ORDER BY date DESC"
	  ).all();
	  
	  if (results && results.length > 0) {
		feedbackData = results as unknown as Feedback[];
	  }
	} catch (error) {
	  console.error("D1 query failed in chat, using mock data:", error);
	}

	// Build AI prompt from D1 results
	const prompt = `
You are a product manager assistant.

Here is user feedback from multiple sources:
${feedbackData.map(f => `(${f.id}) [${f.source}] ${f.text}`).join("\n")}

A PM asked:
"${question}"

Your task:
1. Summarize the major issues or themes.
2. Answer the PM's question clearly.
3. Cite relevant feedback items by their ID numbers.
Return your response in JSON with:
- summary
- answer
- cited_ids (array of numbers)
`;

	const aiResponse = await env.AI.run(
	  "@cf/meta/llama-3-8b-instruct",
	  {
		messages: [
		  { role: "user", content: prompt }
		]
	  }
	);

	return new Response(
	  JSON.stringify({
		question,
		answer: aiResponse.response,
		usage: aiResponse.usage,
	  }),
	  {
		headers: { 
		  "Content-Type": "application/json",
		  "Access-Control-Allow-Origin": "*"
		},
	  }
	);
  }
  
  // GET / → serve web UI
  if (url.pathname === "/") {
	return new Response(getHTML(), {
	  headers: { "Content-Type": "text/html" },
	});
  }

  // Fallback
  return new Response(
	JSON.stringify({
	  status: "ok",
	  message: "Cloudflare feedback bot running",
	  endpoints: ["/feedback", "/chat"],
	}),
	{
	  headers: { "Content-Type": "application/json" },
	}
  );
	},
  } satisfies ExportedHandler<Env>;