// ============================================================
// chat.js – Chat / messaging system for HobbyConnect
// ============================================================

let activeChatUserId = null;
let chatSearchTerm = '';

// Simulated bot responses per interest category
const BOT_RESPONSES = {
  music: [
    'Bạn hay nghe nhạc gì vậy? 🎵',
    'Bạn có biết chơi nhạc cụ nào không?',
    'Mình đang tìm bạn đi xem concert cuối tuần này!',
    'Bạn nghe Spotify hay Apple Music vậy?',
  ],
  gaming: [
    'Bạn đang chơi game gì vậy? 🎮',
    'Có muốn rủ nhau rank không? 😄',
    'Bạn main game gì? MOBA hay FPS?',
    'Mình rank Bronze đây, cần carries 😂',
  ],
  travel: [
    'Bạn đã đi những đâu rồi? ✈️',
    'Có muốn plan một chuyến đi Đà Lạt không?',
    'Bạn thích travel solo hay đi nhóm?',
    'Mình đang lên kế hoạch đi Sa Pa cuối năm!',
  ],
  food: [
    'Bạn thích ăn gì nhất? 🍜',
    'Có quán ngon nào muốn giới thiệu không?',
    'Bạn hay ăn ở đâu vậy?',
    'Mình mới thử bún bò Huế ngon lắm!',
  ],
  default: [
    'Chào bạn! Mình rất vui được kết nối với bạn 😊',
    'Bạn thường làm gì vào cuối tuần?',
    'Chúng mình có nhiều điểm chung thật! 🎯',
    'Khi nào mình cùng gặp nhau ngoài đời thật nhé!',
    'Bạn sống ở khu vực nào vậy?',
    'Mình nghĩ chúng mình sẽ là bạn tốt! 🤝',
    'Wow nghe hay quá! Kể mình nghe thêm đi!',
    'Haha đúng không 😄',
  ]
};

function getAutoReply(u) {
  const commonInterests = getCommonInterests(
    (getCurrentUser() ? getCurrentUser().interests : []) || [],
    u.interests || []
  );
  const mainInterest = commonInterests[0];
  const pool = (mainInterest && BOT_RESPONSES[mainInterest]) || BOT_RESPONSES.default;
  const prevMsgs = getMessages(u.id);
  const usedTexts = prevMsgs.filter(m => m.from === u.id).map(m => m.text);
  const available = pool.filter(t => !usedTexts.includes(t));
  const arr = available.length > 0 ? available : BOT_RESPONSES.default;
  return arr[Math.floor(Math.random() * arr.length)];
}

// ============================================================
// CHAT LIST
// ============================================================
function buildChatList() {
  currentUser = getCurrentUser();
  if (!currentUser) return;

  const friends = currentUser.friends || [];
  const list = document.getElementById('chat-list');
  list.innerHTML = '';

  if (friends.length === 0) {
    list.innerHTML = '<div style="text-align:center;color:var(--text-muted);padding:32px;font-size:0.85rem">Hãy kết bạn để bắt đầu nhắn tin!</div>';
    return;
  }

  const chatItems = friends.map(id => {
    const u = SAMPLE_USERS.find(u => u.id === id);
    if (!u) return null;
    const lastMsg = getLastMessage(id);
    return { u, lastMsg };
  }).filter(Boolean);

  // Sort by last message time
  chatItems.sort((a, b) => {
    const ta = a.lastMsg ? new Date(a.lastMsg.time) : 0;
    const tb = b.lastMsg ? new Date(b.lastMsg.time) : 0;
    return tb - ta;
  });

  const filtered = chatSearchTerm
    ? chatItems.filter(item => item.u.name.toLowerCase().includes(chatSearchTerm))
    : chatItems;

  if (filtered.length === 0) {
    list.innerHTML = '<div style="text-align:center;color:var(--text-muted);padding:20px;font-size:0.85rem">Không tìm thấy</div>';
    return;
  }

  filtered.forEach(({ u, lastMsg }) => {
    const item = document.createElement('div');
    item.className = 'chat-item' + (activeChatUserId === u.id ? ' active' : '');
    item.id = 'chat-item-' + u.id;

    const preview = lastMsg
      ? (lastMsg.from === 'me' ? 'Bạn: ' : '') + lastMsg.text.slice(0, 40) + (lastMsg.text.length > 40 ? '...' : '')
      : 'Bắt đầu cuộc trò chuyện!';

    const timeStr = lastMsg ? formatTime(lastMsg.time) : '';

    item.innerHTML = `
      <div class="chat-item-avatar" style="font-size:1.5rem;background:var(--bg-tertiary)">
        <span>${u.avatar}</span>
        ${u.isOnline ? '<div class="chat-item-online"></div>' : ''}
      </div>
      <div class="chat-item-info">
        <div class="chat-item-name">${u.name}</div>
        <div class="chat-item-preview">${preview}</div>
      </div>
      ${timeStr ? `<div class="chat-item-time">${timeStr}</div>` : ''}
    `;
    item.onclick = () => openChatWindow(u.id);
    list.appendChild(item);
  });
}

function filterChats() {
  chatSearchTerm = document.getElementById('chat-search-input').value.toLowerCase();
  buildChatList();
}

// ============================================================
// CHAT WINDOW
// ============================================================
function openChatWindow(userId) {
  activeChatUserId = userId;
  const u = SAMPLE_USERS.find(u => u.id === userId);
  if (!u) return;
  currentUser = getCurrentUser();

  // Update list selection
  document.querySelectorAll('.chat-item').forEach(el => el.classList.remove('active'));
  const item = document.getElementById('chat-item-' + userId);
  if (item) item.classList.add('active');

  // Show window
  document.getElementById('chat-empty').classList.add('hidden');
  const chatWindow = document.getElementById('chat-window');
  chatWindow.classList.remove('hidden');

  // Mobile: show chat main
  if (window.innerWidth <= 768 || document.body.classList.contains('phone-preview')) {
    document.getElementById('chat-main').classList.add('mobile-active');
  }

  // Header
  const commonInterests = getCommonInterests(currentUser.interests || [], u.interests);
  const commonLabels = commonInterests.slice(0, 3).map(id => {
    const interest = ALL_INTERESTS.find(i => i.id === id);
    return interest ? interest.emoji + ' ' + interest.label : '';
  }).filter(Boolean).join(' · ');

  document.getElementById('chat-header').innerHTML = `
    <div class="chat-header-avatar" style="font-size:1.4rem;background:var(--bg-tertiary)">
      <span>${u.avatar}</span>
    </div>
    <div class="chat-header-info">
      <div class="chat-header-name">${u.name}</div>
      <div class="chat-header-status">${u.isOnline ? '● Đang hoạt động' : 'Offline'}</div>
      ${commonLabels ? `<div class="chat-header-interests">Chung: ${commonLabels}</div>` : ''}
    </div>
    ${window.innerWidth <= 768 || document.body.classList.contains('phone-preview') ? `<button onclick="closeChatWindow()" style="padding:8px;color:var(--text-secondary)">✕</button>` : ''}
  `;

  renderMessages(userId);
  document.getElementById('chat-input').focus();
}

function closeChatWindow() {
  activeChatUserId = null;
  document.getElementById('chat-main').classList.remove('mobile-active');
  document.getElementById('chat-window').classList.add('hidden');
  document.getElementById('chat-empty').classList.remove('hidden');
}

function renderMessages(userId) {
  const container = document.getElementById('chat-messages');
  const messages = getMessages(userId);
  container.innerHTML = '';

  if (messages.length === 0) {
    const u = SAMPLE_USERS.find(u => u.id === userId);
    container.innerHTML = `
      <div style="text-align:center;color:var(--text-muted);padding:40px">
        <div style="font-size:3rem;margin-bottom:12px">${u ? u.avatar : '💬'}</div>
        <p>Bắt đầu cuộc trò chuyện với ${u ? u.name : 'bạn bè'} nhé!</p>
        <p style="font-size:0.8rem;margin-top:8px">Chúc bạn có cuộc trò chuyện vui vẻ 🎉</p>
      </div>
    `;
    return;
  }

  let lastDate = '';
  messages.forEach(msg => {
    const isSent = msg.from === 'me';
    const msgDate = new Date(msg.time).toLocaleDateString('vi-VN');
    const u = SAMPLE_USERS.find(u => u.id === userId);

    if (msgDate !== lastDate) {
      lastDate = msgDate;
      const dateDiv = document.createElement('div');
      dateDiv.style.cssText = 'text-align:center;color:var(--text-muted);font-size:0.75rem;padding:8px 0;';
      dateDiv.textContent = msgDate;
      container.appendChild(dateDiv);
    }

    const msgEl = document.createElement('div');
    msgEl.className = 'msg ' + (isSent ? 'sent' : 'received');
    msgEl.innerHTML = `
      ${!isSent ? `<div class="msg-avatar" style="font-size:0.85rem;background:var(--bg-tertiary)"><span>${u ? u.avatar : '👤'}</span></div>` : ''}
      <div>
        <div class="msg-bubble">${escapeHtml(msg.text)}</div>
        <div class="msg-time">${formatTimeShort(msg.time)}</div>
      </div>
      ${isSent ? `<div class="msg-avatar" style="font-size:0.85rem;background:var(--bg-tertiary)"><span>${getCurrentUser().avatar || '😎'}</span></div>` : ''}
    `;
    container.appendChild(msgEl);
  });

  container.scrollTop = container.scrollHeight;
}

function sendMessage() {
  if (!activeChatUserId) return;
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';

  const msg = {
    from: 'me',
    text,
    time: new Date().toISOString(),
  };
  saveMessage(activeChatUserId, msg);
  renderMessages(activeChatUserId);
  buildChatList();

  // Auto-reply after delay
  const u = SAMPLE_USERS.find(u => u.id === activeChatUserId);
  if (u && u.isOnline) {
    setTimeout(() => {
      const reply = {
        from: activeChatUserId,
        text: getAutoReply(u),
        time: new Date().toISOString(),
      };
      saveMessage(activeChatUserId, reply);
      if (activeChatUserId === u.id) renderMessages(activeChatUserId);
      buildChatList();
      // Show badge if not on chat page
      if (currentPage !== 'chat') {
        const badge = document.getElementById('chat-badge');
        const bnavBadge = document.getElementById('bnav-chat-badge');
        const count = parseInt(badge.textContent || '0') + 1;
        badge.textContent = count;
        badge.classList.remove('hidden');
        bnavBadge.textContent = count;
        bnavBadge.classList.remove('hidden');
      }
    }, 1000 + Math.random() * 2000);
  }
}

function handleChatKeypress(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

// Hide chat badge when entering chat page
document.addEventListener('DOMContentLoaded', () => {
  const navChat = document.getElementById('nav-chat');
  const bnavChat = document.getElementById('bnav-chat');
  [navChat, bnavChat].forEach(el => {
    if (el) el.addEventListener('click', () => {
      document.getElementById('chat-badge').classList.add('hidden');
      document.getElementById('bnav-chat-badge').classList.add('hidden');
    });
  });
});

// ============================================================
// HELPERS
// ============================================================
function formatTime(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  const diff = now - date;
  if (diff < 60000) return 'Vừa xong';
  if (diff < 3600000) return Math.floor(diff / 60000) + ' phút';
  if (diff < 86400000) return Math.floor(diff / 3600000) + ' giờ';
  return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
}

function formatTimeShort(isoString) {
  return new Date(isoString).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
