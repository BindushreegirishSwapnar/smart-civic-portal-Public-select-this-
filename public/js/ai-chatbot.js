// ============================================================
// AI Civic Chatbot — Smart NLP-style response engine
// ============================================================

const CIVIC_KB = [
  // Greetings
  { patterns: ['hello','hi','hey','good morning','good evening','good afternoon','namaste','vanakkam','namaskar'],
    response: "Hello! 👋 I'm your Smart Civic Assistant. I can help you raise complaints, track status, navigate the portal, or answer questions about civic services. What do you need?" },
  { patterns: ['how are you','how r u','whats up','what\'s up'],
    response: "I'm doing great and ready to help! 😊 What civic issue can I assist you with today?" },

  // Raise / Submit complaint
  { patterns: ['raise complaint','submit complaint','file complaint','report issue','report problem','new complaint','lodge complaint','register complaint','how to complain','how to report'],
    response: "To raise a complaint:<br>1. Click <a href='submit-complaint.html' style='color:#34d399;'>Raise Complaint</a> in the navbar<br>2. Select the category (Water, Road, Garbage, etc.)<br>3. Add title, description & photo<br>4. Use 'My Location' for GPS or type your address<br>5. Click Submit — you'll get a Complaint ID instantly! 📋" },

  // Track complaint
  { patterns: ['track','status','check complaint','where is my complaint','complaint id','find complaint','my complaint'],
    response: "To track your complaint:<br>1. Go to <a href='track-complaint.html' style='color:#34d399;'>Track Status</a><br>2. Enter your Complaint ID<br>3. You'll see real-time status: Submitted → In Progress → Resolved<br><br>Don't have your ID? Check your registration email or ask the admin." },

  // Categories
  { patterns: ['water','leakage','pipe','water supply','drainage','flood','sewage'],
    response: "💧 <b>Water Issues</b> — Select 'Water Leakage' category when raising your complaint. Include the exact location and a photo if possible. Water issues are typically resolved within 24-48 hours." },
  { patterns: ['road','pothole','damage','crack','broken road','street','footpath','pavement'],
    response: "🚧 <b>Road Damage</b> — Select 'Road Damage' category. Mention the road name and nearest landmark. Road repairs are usually scheduled within 3-7 days depending on severity." },
  { patterns: ['garbage','waste','trash','dustbin','litter','cleaning','sweeping','sanitation'],
    response: "🗑️ <b>Garbage/Sanitation</b> — Select 'Garbage' category. Mention the area and frequency of the issue. Sanitation complaints are usually addressed within 24 hours." },
  { patterns: ['light','street light','lamp','dark','electricity','power','bulb'],
    response: "�� <b>Street Light Issues</b> — Select 'Street Light' category. Note the pole number if visible and the exact street. Electrical issues are forwarded to the electricity department." },
  { patterns: ['park','garden','tree','plant','green','playground'],
    response: "🌳 <b>Parks & Gardens</b> — Select 'Other' category and mention 'Park/Garden' in the title. Include the park name and specific issue." },
  { patterns: ['noise','pollution','smoke','air','environment'],
    response: "🌿 <b>Environment Issues</b> — Select 'Other' category. For noise/pollution complaints, mention the source, time, and frequency of the issue." },

  // Priority
  { patterns: ['urgent','emergency','priority','critical','immediate','asap','danger','dangerous'],
    response: "🚨 For urgent issues, set Priority to <b>High</b> when raising your complaint. For life-threatening emergencies, please also call your local emergency services (100/108). High priority complaints are reviewed within 2 hours." },

  // Admin
  { patterns: ['admin','dashboard','official','officer','manage','management'],
    response: "🛡️ The <a href='admin.html' style='color:#34d399;'>Admin Dashboard</a> is for civic officials. It shows all complaints, allows status updates, and provides statistics. Login with admin credentials to access it." },

  // Login / Register
  { patterns: ['login','sign in','signin','log in'],
    response: "To login: go to <a href='login.html' style='color:#34d399;'>Login page</a> and enter your email & password.<br><br>Test accounts:<br>• admin@civic.com / admin123<br>• citizen@civic.com / citizen123" },
  { patterns: ['register','sign up','signup','create account','new account'],
    response: "To register: go to <a href='register.html' style='color:#34d399;'>Register page</a>, fill in your name, email, and password. Registration is free and takes under a minute! ✅" },
  { patterns: ['forgot password','reset password','password','lost password'],
    response: "For password issues, please contact the admin at admin@civic.com or use the admin panel to reset your account." },

  // Map
  { patterns: ['map','location','where','area','zone','heatmap','live map'],
    response: "🗺️ Check the <a href='complaint-map.html' style='color:#34d399;'>Live Complaint Map</a> to see all complaints in your city. You can filter by category, status, and toggle a heatmap to see problem hotspots!" },

  // Voice
  { patterns: ['voice','record','audio','speak','microphone','mic'],
    response: "🎤 You can record a voice complaint on the <a href='submit-complaint.html' style='color:#34d399;'>Raise Complaint</a> page. Click the microphone button, speak your complaint, and it will be attached to your submission." },

  // Status meanings
  { patterns: ['submitted','pending','in progress','resolved','what does','status mean','status meaning'],
    response: "📊 <b>Complaint Status Guide:</b><br>• <b>Submitted</b> — Received, awaiting review<br>• <b>In Progress</b> — Assigned to a department, work started<br>• <b>Resolved</b> — Issue fixed and closed<br><br>You can track this on the Track Status page." },

  // Time / SLA
  { patterns: ['how long','when','time','days','hours','resolve','resolution time','sla'],
    response: "⏱️ <b>Expected Resolution Times:</b><br>• Water issues: 24-48 hours<br>• Garbage: 24 hours<br>• Road damage: 3-7 days<br>• Street lights: 2-3 days<br>• High priority: 2 hours review<br><br>Times may vary based on severity." },

  // Delete
  { patterns: ['delete','remove complaint','cancel complaint'],
    response: "🗑️ Only <b>Resolved</b> complaints can be deleted. Go to the Admin Dashboard, find the resolved complaint, and click the red Delete button. A confirmation popup will appear before deletion." },

  // Languages
  { patterns: ['language','hindi','tamil','telugu','marathi','kannada','translate','change language'],
    response: "🌐 The portal supports 6 languages! Use the language dropdown in the navbar to switch between:<br>• English 🇬🇧<br>• हिंदी (Hindi)<br>• தமிழ் (Tamil)<br>• తెలుగు (Telugu)<br>• मराठी (Marathi)<br>• ಕನ್ನಡ (Kannada)" },

  // Thanks
  { patterns: ['thank','thanks','thank you','thankyou','great','awesome','good','nice','helpful','perfect'],
    response: "You're welcome! 😊 Happy to help. Is there anything else you'd like to know about the Civic Portal?" },

  // Bye
  { patterns: ['bye','goodbye','see you','exit','close','quit'],
    response: "Goodbye! 👋 Feel free to come back anytime. Together we make our city better! 🏙️" },

  // Help
  { patterns: ['help','what can you do','options','menu','features','capabilities'],
    response: "🤖 <b>I can help you with:</b><br>• 📋 Raising a new complaint<br>• �� Tracking complaint status<br>• 🗺️ Finding the live map<br>• 💧 Water, Road, Garbage, Light issues<br>• 👤 Login & Registration<br>• ⏱️ Resolution timelines<br>• 🌐 Language options<br><br>Just type your question!" },
];

// Quick reply suggestions
const QUICK_REPLIES = [
  "Raise a complaint",
  "Track my complaint",
  "View live map",
  "How long to resolve?",
  "Change language"
];

// ---- Engine ----
function getBotResponse(input) {
  const lower = input.toLowerCase().trim();
  for (const item of CIVIC_KB) {
    if (item.patterns.some(p => lower.includes(p))) {
      return item.response;
    }
  }
  // Fuzzy fallback
  if (lower.length < 3) return "Could you elaborate a bit more? I want to make sure I help you correctly. 😊";
  return "I'm not sure about that specific query. Here's what I can help with:<br>• Raising or tracking complaints<br>• Water, Road, Garbage, Street Light issues<br>• Login, Register, Admin access<br>• Live map & voice recording<br><br>Try asking something like <i>'how to raise a complaint'</i> or type <b>help</b> for all options.";
}

// ---- UI ----
function createChatbotWidget() {
  if (document.getElementById('ai-chatbot-widget')) return;

  const widget = document.createElement('div');
  widget.id = 'ai-chatbot-widget';
  widget.innerHTML = `
    <style>
      #ai-chatbot-widget { position:fixed; bottom:24px; right:24px; z-index:99999; font-family:'Poppins',sans-serif; }
      #ai-chat-toggle {
        width:62px; height:62px; border-radius:50%;
        background:linear-gradient(135deg,#1e3a8a,#2563eb);
        border:none; color:white; font-size:1.6rem;
        box-shadow:0 6px 24px rgba(30,58,138,0.45);
        cursor:pointer; transition:transform 0.2s,box-shadow 0.2s;
        display:flex; align-items:center; justify-content:center;
      }
      #ai-chat-toggle:hover { transform:scale(1.1); box-shadow:0 10px 30px rgba(30,58,138,0.55); }
      #ai-chat-badge {
        position:absolute; top:-4px; right:-4px;
        background:#ef4444; color:white; border-radius:50%;
        width:20px; height:20px; font-size:0.7rem; font-weight:700;
        display:flex; align-items:center; justify-content:center;
        animation:pulse-badge 2s infinite;
      }
      @keyframes pulse-badge { 0%,100%{transform:scale(1);} 50%{transform:scale(1.2);} }
      #ai-chat-box {
        display:none; position:absolute; bottom:75px; right:0;
        width:360px; background:white; border-radius:20px;
        box-shadow:0 20px 60px rgba(0,0,0,0.18);
        overflow:hidden; flex-direction:column;
        animation:slideUp 0.3s ease;
      }
      @keyframes slideUp { from{opacity:0;transform:translateY(20px);} to{opacity:1;transform:translateY(0);} }
      #ai-chat-header {
        background:linear-gradient(135deg,#1e3a8a,#2563eb);
        padding:1rem 1.25rem; color:white;
        display:flex; justify-content:space-between; align-items:center;
      }
      .ai-chat-header-info { display:flex; align-items:center; gap:10px; }
      .ai-avatar {
        width:40px; height:40px; background:rgba(255,255,255,0.2);
        border-radius:50%; display:flex; align-items:center; justify-content:center;
        font-size:1.2rem;
      }
      .ai-online-dot {
        width:10px; height:10px; background:#34d399; border-radius:50%;
        display:inline-block; margin-right:5px; animation:blink 2s infinite;
      }
      @keyframes blink { 0%,100%{opacity:1;} 50%{opacity:0.3;} }
      #ai-chat-close {
        background:none; border:none; color:white;
        font-size:1.4rem; cursor:pointer; line-height:1; padding:0;
      }
      #ai-chat-messages {
        height:320px; overflow-y:auto; padding:1rem;
        display:flex; flex-direction:column; gap:0.75rem;
        background:#f8fafc;
      }
      #ai-chat-messages::-webkit-scrollbar { width:4px; }
      #ai-chat-messages::-webkit-scrollbar-thumb { background:#cbd5e1; border-radius:4px; }
      .msg-bot, .msg-user { max-width:82%; font-size:0.88rem; line-height:1.5; padding:0.65rem 1rem; border-radius:16px; }
      .msg-bot { background:white; color:#1e293b; border-radius:4px 16px 16px 16px; box-shadow:0 2px 8px rgba(0,0,0,0.06); align-self:flex-start; }
      .msg-user { background:linear-gradient(135deg,#1e3a8a,#2563eb); color:white; border-radius:16px 4px 16px 16px; align-self:flex-end; }
      .msg-bot a { color:#2563eb; }
      .typing-indicator { display:flex; gap:4px; padding:0.65rem 1rem; background:white; border-radius:4px 16px 16px 16px; width:fit-content; box-shadow:0 2px 8px rgba(0,0,0,0.06); }
      .typing-dot { width:8px; height:8px; background:#94a3b8; border-radius:50%; animation:typing 1.2s infinite; }
      .typing-dot:nth-child(2) { animation-delay:0.2s; }
      .typing-dot:nth-child(3) { animation-delay:0.4s; }
      @keyframes typing { 0%,60%,100%{transform:translateY(0);} 30%{transform:translateY(-6px);} }
      #ai-quick-replies {
        padding:0.5rem 1rem; display:flex; flex-wrap:wrap; gap:6px;
        background:#f8fafc; border-top:1px solid #e2e8f0;
      }
      .quick-reply-btn {
        background:white; border:1px solid #e2e8f0; color:#1e3a8a;
        border-radius:50px; padding:0.3rem 0.85rem; font-size:0.78rem;
        font-weight:600; cursor:pointer; transition:all 0.2s;
        font-family:'Poppins',sans-serif;
      }
      .quick-reply-btn:hover { background:#1e3a8a; color:white; border-color:#1e3a8a; }
      #ai-chat-input-area {
        padding:0.75rem; border-top:1px solid #e2e8f0;
        display:flex; gap:0.5rem; background:white;
      }
      #ai-chat-input {
        flex:1; border:1.5px solid #e2e8f0; border-radius:50px;
        padding:0.55rem 1rem; font-size:0.88rem; outline:none;
        font-family:'Poppins',sans-serif; transition:border-color 0.2s;
      }
      #ai-chat-input:focus { border-color:#2563eb; }
      #ai-chat-send {
        background:linear-gradient(135deg,#1e3a8a,#2563eb);
        border:none; color:white; width:40px; height:40px;
        border-radius:50%; cursor:pointer; font-size:1rem;
        display:flex; align-items:center; justify-content:center;
        transition:transform 0.2s;
      }
      #ai-chat-send:hover { transform:scale(1.1); }
      @media(max-width:480px) { #ai-chat-box { width:calc(100vw - 32px); right:-8px; } }
    </style>

    <button id="ai-chat-toggle" onclick="toggleAIChat()" title="Chat with Civic Assistant">
      <span>🤖</span>
      <div id="ai-chat-badge">1</div>
    </button>

    <div id="ai-chat-box">
      <div id="ai-chat-header">
        <div class="ai-chat-header-info">
          <div class="ai-avatar">🤖</div>
          <div>
            <div style="font-weight:700;font-size:1rem;">Civic AI Assistant</div>
            <div style="font-size:0.75rem;opacity:0.85;"><span class="ai-online-dot"></span>Online — Always here to help</div>
          </div>
        </div>
        <button id="ai-chat-close" onclick="toggleAIChat()">✕</button>
      </div>

      <div id="ai-chat-messages"></div>

      <div id="ai-quick-replies"></div>

      <div id="ai-chat-input-area">
        <input id="ai-chat-input" type="text" placeholder="Ask me anything about civic services..." 
          onkeypress="if(event.key==='Enter')sendAIMessage()">
        <button id="ai-chat-send" onclick="sendAIMessage()">➤</button>
      </div>
    </div>
  `;
  document.body.appendChild(widget);

  // Show welcome message after short delay
  setTimeout(() => {
    addBotMessage("👋 Hi! I'm your <b>Civic AI Assistant</b>. I can help you raise complaints, track issues, navigate the portal, and answer questions about civic services.<br><br>How can I help you today?");
    renderQuickReplies();
  }, 800);
}

function toggleAIChat() {
  const box = document.getElementById('ai-chat-box');
  const badge = document.getElementById('ai-chat-badge');
  const isOpen = box.style.display === 'flex';
  box.style.display = isOpen ? 'none' : 'flex';
  box.style.flexDirection = 'column';
  if (!isOpen && badge) badge.style.display = 'none';
}

function addBotMessage(html) {
  const msgs = document.getElementById('ai-chat-messages');
  const div = document.createElement('div');
  div.className = 'msg-bot';
  div.innerHTML = html;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function addUserMessage(text) {
  const msgs = document.getElementById('ai-chat-messages');
  const div = document.createElement('div');
  div.className = 'msg-user';
  div.textContent = text;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function showTyping() {
  const msgs = document.getElementById('ai-chat-messages');
  const div = document.createElement('div');
  div.id = 'typing-indicator';
  div.className = 'typing-indicator';
  div.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function hideTyping() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

function renderQuickReplies() {
  const container = document.getElementById('ai-quick-replies');
  if (!container) return;
  container.innerHTML = QUICK_REPLIES.map(q =>
    `<button class="quick-reply-btn" onclick="handleQuickReply('${q}')">${q}</button>`
  ).join('');
}

function handleQuickReply(text) {
  document.getElementById('ai-quick-replies').innerHTML = '';
  addUserMessage(text);
  showTyping();
  setTimeout(() => {
    hideTyping();
    addBotMessage(getBotResponse(text));
  }, 700);
}

function sendAIMessage() {
  const input = document.getElementById('ai-chat-input');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  document.getElementById('ai-quick-replies').innerHTML = '';
  addUserMessage(text);
  showTyping();
  const delay = 600 + Math.random() * 600;
  setTimeout(() => {
    hideTyping();
    addBotMessage(getBotResponse(text));
    // Show quick replies again after response
    setTimeout(renderQuickReplies, 300);
  }, delay);
}

// Auto-init on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', createChatbotWidget);
} else {
  createChatbotWidget();
}