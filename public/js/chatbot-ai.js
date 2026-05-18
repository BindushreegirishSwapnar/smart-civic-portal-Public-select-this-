// ===== CIVIC AI CHATBOT ENGINE =====
const CivicBot = (() => {
  const KB = [
    {
      patterns: ['hello','hi','hey','good morning','good evening','good afternoon','namaste','vanakkam','namaskar'],
      responses: [
        "Hello! I'm CivicBot, your smart assistant for the Civic Portal. How can I help you today?",
        "Hi there! Welcome to the Smart Civic Portal. Ask me anything about complaints, tracking, or services!",
        "Hey! Great to see you. I'm here to help with any civic issues or portal questions."
      ],
      quick: ['Raise a complaint','Track my complaint','How does it work?','Contact support']
    },
    {
      patterns: ['raise','submit','file','report','new complaint','lodge','register complaint','how to complain'],
      responses: [
        "To raise a complaint:\n1. Click 'Raise Complaint' in the navbar\n2. Fill in the category, title & description\n3. Add a photo or voice recording (optional)\n4. Click your location on the map\n5. Submit!\n\nYou'll get a unique Complaint ID to track it.",
        "Filing a complaint is easy! Go to the 'Raise Complaint' page, describe your issue, attach a photo if you have one, and hit Submit. You'll receive a tracking ID instantly."
      ],
      quick: ['What categories exist?','Track a complaint','Upload photo?']
    },
    {
      patterns: ['track','status','check','where is','my complaint','complaint id','follow up'],
      responses: [
        "To track your complaint:\n1. Go to the 'Track Status' page\n2. Enter your Complaint ID\n3. See real-time status updates!\n\nStatuses: Submitted → In Progress → Resolved",
        "You can track any complaint using its unique ID on the Track Status page. The status updates in real-time as officials work on it."
      ],
      quick: ['What is my complaint ID?','How long does it take?','Raise a complaint']
    },
    {
      patterns: ['category','categories','type','water','road','garbage','street light','drainage','pothole'],
      responses: [
        "We handle these civic complaint categories:\n🔵 Water Leakage / Supply\n🟡 Road Damage / Potholes\n🔴 Garbage / Waste\n🟠 Street Light Issues\n🟢 Drainage Problems\n⚪ Other Issues\n\nPick the most relevant one when filing.",
      ],
      quick: ['Raise a complaint','View on map']
    },
    {
      patterns: ['map','location','where','area','hotspot','heatmap','nearby'],
      responses: [
        "The Live Complaint Map shows all reported issues across the city! You can:\n📍 See complaint markers by location\n🔥 Toggle heatmap to spot problem areas\n🔍 Filter by category or status\n\nClick 'Live Map' in the navbar to explore."
      ],
      quick: ['Open Live Map','Filter by category','Raise a complaint']
    },
    {
      patterns: ['admin','official','authority','officer','who handles','department','assigned'],
      responses: [
        "Complaints are routed to the relevant civic department based on category. Admins can:\n✅ View all complaints\n🔄 Update status\n📊 See statistics\n🗑️ Delete resolved complaints\n\nThe Admin Panel is accessible to authorized officials only."
      ],
      quick: ['Track my complaint','Complaint categories']
    },
    {
      patterns: ['login','sign in','account','password','forgot','credentials'],
      responses: [
        "To login:\n1. Click 'Login' in the navbar\n2. Enter your email & password\n3. Click Sign In\n\nTest accounts:\n👤 citizen@civic.com / citizen123\n🛡️ admin@civic.com / admin123",
        "You can sign in using your registered email and password. Don't have an account? Click 'Register' to create one for free!"
      ],
      quick: ['Register account','Forgot password?','Admin login']
    },
    {
      patterns: ['register','sign up','create account','new user','join'],
      responses: [
        "Creating an account is free and quick!\n1. Click 'Register' in the navbar\n2. Enter your name, email & password\n3. Submit — you're in!\n\nRegistered users can track all their complaints in one place."
      ],
      quick: ['Login instead','Raise a complaint']
    },
    {
      patterns: ['voice','record','audio','speak','microphone'],
      responses: [
        "Yes! You can record a voice complaint on the Raise Complaint page. Just click the 🎤 microphone button, speak your issue, and stop recording. The audio gets attached to your complaint automatically."
      ],
      quick: ['Raise a complaint','Upload photo?']
    },
    {
      patterns: ['photo','image','picture','upload','attach','evidence'],
      responses: [
        "You can attach photos as evidence when raising a complaint. On the Raise Complaint page, use the file upload section to add images of the issue. This helps officials understand and resolve it faster."
      ],
      quick: ['Raise a complaint','Voice recording?']
    },
    {
      patterns: ['how long','time','days','resolve','when','deadline','sla'],
      responses: [
        "Resolution times vary by category and priority:\n🔴 High Priority: 24–48 hours\n🟡 Medium Priority: 3–5 days\n🟢 Low Priority: 7–10 days\n\nYou can track real-time progress using your Complaint ID."
      ],
      quick: ['Track my complaint','Raise a complaint']
    },
    {
      patterns: ['delete','remove','cancel','withdraw'],
      responses: [
        "Only resolved complaints can be deleted. In the Admin Panel, a Delete button appears next to complaints marked as 'Resolved'. Citizens cannot delete complaints — only admins can."
      ],
      quick: ['Track my complaint','Admin panel']
    },
    {
      patterns: ['language','hindi','tamil','telugu','kannada','marathi','english'],
      responses: [
        "The portal supports 6 languages! Use the language switcher in the top navbar:\n🇬🇧 English\n🇮🇳 हिंदी (Hindi)\n🇮🇳 தமிழ் (Tamil)\n🇮🇳 తెలుగు (Telugu)\n🇮🇳 ಕನ್ನಡ (Kannada)\n🇮🇳 मराठी (Marathi)"
      ],
      quick: ['Other features','Raise a complaint']
    },
    {
      patterns: ['thank','thanks','thank you','great','awesome','good','nice','helpful','perfect'],
      responses: [
        "You're welcome! Happy to help. Is there anything else I can assist you with?",
        "Glad I could help! Feel free to ask if you have more questions.",
        "Anytime! Your civic engagement makes the city better. 🏙️"
      ],
      quick: ['Raise a complaint','Track my complaint','View map']
    },
    {
      patterns: ['bye','goodbye','exit','close','done','ok thanks'],
      responses: [
        "Goodbye! Have a great day. Remember, your voice makes the city better! 🌟",
        "Take care! Come back anytime you need help with civic issues. 👋"
      ],
      quick: []
    },
    {
      patterns: ['help','what can you do','features','options','menu'],
      responses: [
        "Here's what I can help you with:\n📝 Raise a new complaint\n🔍 Track complaint status\n🗺️ Navigate the Live Map\n👤 Login / Register\n📸 Upload photos or voice\n🌐 Switch languages\n⏱️ Check resolution times\n\nJust ask me anything!"
      ],
      quick: ['Raise a complaint','Track status','Live Map','Login help']
    }
  ];

  function findResponse(input) {
    const lower = input.toLowerCase().trim();
    for (const item of KB) {
      if (item.patterns.some(p => lower.includes(p))) {
        const r = item.responses;
        return { text: r[Math.floor(Math.random() * r.length)], quick: item.quick || [] };
      }
    }
    return {
      text: "I'm not sure about that, but I'm always learning! Try asking about:\n• Raising a complaint\n• Tracking status\n• The Live Map\n• Login or registration\n\nOr type 'help' to see all options.",
      quick: ['Raise a complaint','Track status','Help','Live Map']
    };
  }

  return { findResponse };
})();

// ===== CHATBOT UI =====
let chatOpen = false;

function toggleChatbot() {
  chatOpen = !chatOpen;
  const win = document.getElementById('chatbot-window');
  const dot = document.querySelector('#chatbot-fab .notif-dot');
  win.style.display = chatOpen ? 'block' : 'none';
  if (dot) dot.style.display = 'none';
  if (chatOpen) {
    document.getElementById('chatbot-input').focus();
    scrollMessages();
  }
}

function scrollMessages() {
  const msgs = document.getElementById('chatbot-messages');
  if (msgs) msgs.scrollTop = msgs.scrollHeight;
}

function appendMessage(text, sender, quickReplies = []) {
  const msgs = document.getElementById('chatbot-messages');
  const wrap = document.createElement('div');
  wrap.className = sender === 'bot' ? 'msg-bot' : 'msg-user';
  wrap.style.cssText = 'display:flex;gap:8px;align-items:flex-end;max-width:88%;' + (sender === 'user' ? 'align-self:flex-end;flex-direction:row-reverse;' : '');

  if (sender === 'bot') {
    wrap.innerHTML = `<div class="msg-avatar"><i class="bi bi-robot"></i></div><div class="msg-bubble" style="background:white;color:#1e293b;border-radius:4px 16px 16px 16px;box-shadow:0 2px 8px rgba(0,0,0,0.07);padding:0.65rem 1rem;font-size:0.88rem;line-height:1.5;white-space:pre-line;">${text}</div>`;
  } else {
    wrap.innerHTML = `<div class="msg-bubble" style="background:linear-gradient(135deg,#1e3a8a,#2563eb);color:white;border-radius:16px 4px 16px 16px;padding:0.65rem 1rem;font-size:0.88rem;line-height:1.5;">${text}</div>`;
  }
  msgs.appendChild(wrap);

  if (quickReplies.length > 0) {
    const qr = document.createElement('div');
    qr.className = 'quick-replies';
    qr.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;padding:0.5rem 1rem 0;';
    quickReplies.forEach(q => {
      const btn = document.createElement('button');
      btn.className = 'quick-btn';
      btn.textContent = q;
      btn.style.cssText = 'background:white;border:1.5px solid #2563eb;color:#2563eb;border-radius:50px;padding:0.3rem 0.85rem;font-size:0.8rem;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;';
      btn.onclick = () => { qr.remove(); sendMessage(q); };
      qr.appendChild(btn);
    });
    msgs.appendChild(qr);
  }
  scrollMessages();
}

function showTyping() {
  const msgs = document.getElementById('chatbot-messages');
  const t = document.createElement('div');
  t.id = 'typing-indicator';
  t.className = 'msg-bot';
  t.style.cssText = 'display:flex;gap:8px;align-items:flex-end;';
  t.innerHTML = `<div class="msg-avatar" style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#1e3a8a,#2563eb);display:flex;align-items:center;justify-content:center;font-size:0.75rem;color:white;"><i class="bi bi-robot"></i></div><div style="background:white;border-radius:4px 16px 16px 16px;padding:0.65rem 1rem;box-shadow:0 2px 8px rgba(0,0,0,0.07);display:flex;gap:4px;align-items:center;"><span style="width:8px;height:8px;background:#94a3b8;border-radius:50%;display:inline-block;animation:typing 1.2s infinite;"></span><span style="width:8px;height:8px;background:#94a3b8;border-radius:50%;display:inline-block;animation:typing 1.2s 0.2s infinite;"></span><span style="width:8px;height:8px;background:#94a3b8;border-radius:50%;display:inline-block;animation:typing 1.2s 0.4s infinite;"></span></div>`;
  msgs.appendChild(t);
  scrollMessages();
}

function hideTyping() {
  const t = document.getElementById('typing-indicator');
  if (t) t.remove();
}

function sendMessage(text) {
  const input = document.getElementById('chatbot-input');
  const msg = text || input.value.trim();
  if (!msg) return;
  if (input) input.value = '';

  // Remove old quick replies
  document.querySelectorAll('.quick-replies').forEach(el => el.remove());

  appendMessage(msg, 'user');
  showTyping();

  const delay = 600 + Math.random() * 600;
  setTimeout(() => {
    hideTyping();
    const result = CivicBot.findResponse(msg);
    appendMessage(result.text, 'bot', result.quick);
  }, delay);
}

// Init on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // Add keyframe for typing animation if not present
  if (!document.getElementById('chatbot-keyframes')) {
    const style = document.createElement('style');
    style.id = 'chatbot-keyframes';
    style.textContent = '@keyframes typing{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-8px)}}';
    document.head.appendChild(style);
  }

  // Show welcome message after short delay
  setTimeout(() => {
    appendMessage(
      "👋 Hi! I'm CivicBot, your AI assistant for the Smart Civic Portal.\n\nI can help you raise complaints, track status, navigate the map, and more!",
      'bot',
      ['Raise a complaint', 'Track status', 'How does it work?', 'Help']
    );
  }, 800);
});