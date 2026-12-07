// ============================================================
// app.js – Main application logic for HobbyConnect
// ============================================================

let currentPage = 'discover';
let currentUser = null;
let discoverUsers = [];
let selectedInterestsOnboard = [];
let selectedAvatarOnboard = AVATAR_EMOJIS[0];
let filterInterestValue = 'all';
let filterSortValue = 'match';

// ============================================================
// INIT
// ============================================================
window.addEventListener('DOMContentLoaded', () => {
  initDeviceMode();
  initThemeMode();
  setTimeout(() => {
    const cu = getCurrentUser();
    document.getElementById('splash-screen').classList.add('hidden');
    if (cu) {
      currentUser = cu;
      initApp();
    } else {
      document.getElementById('auth-screen').classList.remove('hidden');
    }
  }, 1800);
});

function initDeviceMode() {
  setPhoneMode(LS.get('phoneMode') === true, false);
}

function toggleDeviceMode() {
  setPhoneMode(!document.body.classList.contains('phone-preview'));
}

function setPhoneMode(enabled, persist = true) {
  document.body.classList.toggle('phone-preview', enabled);
  const button = document.getElementById('view-mode-toggle');
  if (button) {
    button.textContent = enabled ? '💻 Giao diện laptop' : '📱 Giao diện điện thoại';
    button.setAttribute('aria-pressed', String(enabled));
  }
  if (persist) LS.set('phoneMode', enabled);
}

function initThemeMode() {
  setThemeMode(LS.get('theme') === 'light' ? 'light' : 'dark', false);
}

function toggleThemeMode() {
  setThemeMode(document.body.classList.contains('light-theme') ? 'dark' : 'light');
}

function setThemeMode(theme, persist = true) {
  const isLight = theme === 'light';
  document.body.classList.toggle('light-theme', isLight);
  const button = document.getElementById('theme-mode-toggle');
  if (button) {
    button.textContent = isLight ? '🌙 Tối' : '☀️ Sáng';
    button.setAttribute('aria-pressed', String(isLight));
    button.setAttribute('aria-label', isLight ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng');
  }
  if (persist) LS.set('theme', isLight ? 'light' : 'dark');
}

function initApp() {
  currentUser = getCurrentUser();
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('onboarding-screen').classList.add('hidden');
  document.getElementById('app-screen').classList.remove('hidden');
  updateSidebar();
  buildDiscoverGrid();
  buildFriendsPage();
  buildChatList();
  buildProfilePage();
  updateBadges();
  initSampleMessages();
}

// ============================================================
// AUTH
// ============================================================
function switchAuthTab(tab) {
  document.getElementById('login-form').classList.toggle('hidden', tab !== 'login');
  document.getElementById('register-form').classList.toggle('hidden', tab !== 'register');
  document.getElementById('tab-login').classList.toggle('active', tab === 'login');
  document.getElementById('tab-register').classList.toggle('active', tab === 'register');
}

function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  const result = loginUser(username, password);
  if (!result.ok) {
    document.getElementById('login-error').textContent = result.msg;
    return;
  }
  document.getElementById('login-error').textContent = '';
  currentUser = result.user;
  initApp();
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const username = document.getElementById('reg-username').value.trim().toLowerCase();
  const age = parseInt(document.getElementById('reg-age').value);
  const location = document.getElementById('reg-location').value.trim();
  const password = document.getElementById('reg-password').value;

  if (!name || !username || !password || !location) {
    document.getElementById('reg-error').textContent = 'Vui lòng điền đầy đủ thông tin!';
    return;
  }
  if (username.length < 3) {
    document.getElementById('reg-error').textContent = 'Tên đăng nhập phải có ít nhất 3 ký tự!';
    return;
  }

  const result = registerUser({ name, username, age, location, password });
  if (!result.ok) {
    document.getElementById('reg-error').textContent = result.msg;
    return;
  }

  document.getElementById('reg-error').textContent = '';
  currentUser = result.user;
  setCurrentUser(currentUser);
  showOnboarding();
}

function handleLogout() {
  clearCurrentUser();
  currentUser = null;
  location.reload();
}

// ============================================================
// ONBOARDING
// ============================================================
function showOnboarding() {
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('onboarding-screen').classList.remove('hidden');
  buildInterestsGrid('interests-grid', selectedInterestsOnboard, onSelectInterestOnboard);
  buildAvatarPicker();
}

function buildInterestsGrid(containerId, selectedArr, onSelect) {
  const grid = document.getElementById(containerId);
  grid.innerHTML = '';
  ALL_INTERESTS.forEach(interest => {
    const chip = document.createElement('div');
    chip.className = 'interest-chip' + (selectedArr.includes(interest.id) ? ' selected' : '');
    chip.innerHTML = `<span>${interest.emoji}</span><span>${interest.label}</span>`;
    chip.onclick = () => onSelect(interest.id, chip, selectedArr);
    grid.appendChild(chip);
  });
}

function onSelectInterestOnboard(id, chip, arr) {
  const idx = arr.indexOf(id);
  if (idx === -1) {
    arr.push(id);
    chip.classList.add('selected');
  } else {
    arr.splice(idx, 1);
    chip.classList.remove('selected');
  }
  document.getElementById('selected-count').textContent = arr.length;
  document.getElementById('ob-next-btn').disabled = arr.length < 3;
}

function buildAvatarPicker() {
  const container = document.getElementById('avatar-options');
  container.innerHTML = '';
  const img = document.getElementById('avatar-img');
  img.style.display = 'none';
  const preview = document.getElementById('avatar-preview');
  preview.style.fontSize = '2.5rem';
  preview.style.display = 'flex';
  preview.style.alignItems = 'center';
  preview.style.justifyContent = 'center';
  preview.dataset.emoji = selectedAvatarOnboard;
  preview.querySelector('img').insertAdjacentHTML('beforebegin', `<span id="avatar-emoji-preview" style="font-size:2.5rem">${selectedAvatarOnboard}</span>`);

  AVATAR_EMOJIS.forEach(em => {
    const opt = document.createElement('div');
    opt.className = 'avatar-opt' + (em === selectedAvatarOnboard ? ' selected' : '');
    opt.textContent = em;
    opt.onclick = () => {
      document.querySelectorAll('.avatar-opt').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      selectedAvatarOnboard = em;
      const eprev = document.getElementById('avatar-emoji-preview');
      if (eprev) eprev.textContent = em;
    };
    container.appendChild(opt);
  });
}

function goToStep2() {
  document.getElementById('ob-step1').classList.add('hidden');
  document.getElementById('ob-step2').classList.remove('hidden');
}

function finishOnboarding() {
  const bio = document.getElementById('ob-bio').value.trim();
  // Seed 2 sample friends for demo purposes
  const sampleFriends = ['u001', 'u004'];
  const sampleReceived = ['u007', 'u009'];

  const updated = updateCurrentUser({
    interests: [...selectedInterestsOnboard],
    avatar: selectedAvatarOnboard,
    bio: bio || 'Xin chào! Mình mới tham gia HobbyConnect 👋',
    friends: sampleFriends,
    receivedRequests: sampleReceived,
    sentRequests: [],
    messages: {},
  });
  currentUser = updated;
  initApp();
  showToast('🎉 Chào mừng ' + currentUser.name + '! Hãy khám phá bạn bè mới!');
}

// ============================================================
// NAVIGATION
// ============================================================
function showPage(page, el, isMobile = false) {
  currentPage = page;
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
    p.classList.add('hidden');
  });
  const target = document.getElementById('page-' + page);
  target.classList.remove('hidden');
  target.classList.add('active');

  // Update sidebar nav
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navEl = document.getElementById('nav-' + page);
  if (navEl) navEl.classList.add('active');

  // Update bottom nav
  document.querySelectorAll('.bnav-item').forEach(n => n.classList.remove('active'));
  const bnavEl = document.getElementById('bnav-' + page);
  if (bnavEl) bnavEl.classList.add('active');

  // Refresh pages
  if (page === 'friends') buildFriendsPage();
  if (page === 'chat') buildChatList();
  if (page === 'profile') buildProfilePage();
  if (page === 'discover') buildDiscoverGrid();

  return false;
}

// ============================================================
// SIDEBAR
// ============================================================
function updateSidebar() {
  currentUser = getCurrentUser();
  if (!currentUser) return;
  document.getElementById('sidebar-name').textContent = currentUser.name;
  const avatarEl = document.getElementById('sidebar-avatar');
  setAvatarEl(avatarEl, currentUser.avatar);
}

function setAvatarEl(el, avatar) {
  if (!el) return;
  if (avatar && avatar.length <= 4 && !avatar.startsWith('http')) {
    // Emoji avatar – show as background text
    el.style.display = 'flex';
    el.style.alignItems = 'center';
    el.style.justifyContent = 'center';
    el.style.fontSize = el.width > 60 ? '2rem' : '1.4rem';
    el.style.background = 'var(--bg-tertiary)';
    el.alt = '';
    el.src = '';
    // Replace with a span approach if needed
    const parent = el.parentElement;
    if (parent && !parent.querySelector('.emoji-avatar-text')) {
      const span = document.createElement('span');
      span.className = 'emoji-avatar-text';
      span.textContent = avatar;
      span.style.cssText = `font-size:inherit;line-height:1;position:absolute;`;
      el.style.position = 'relative';
      el.style.visibility = 'hidden';
      parent.style.position = 'relative';
      parent.appendChild(span);
    } else if (parent) {
      const span = parent.querySelector('.emoji-avatar-text');
      if (span) span.textContent = avatar;
    }
  } else if (avatar) {
    el.src = avatar;
    el.style.visibility = 'visible';
  }
}

// ============================================================
// DISCOVER
// ============================================================
function buildDiscoverGrid() {
  currentUser = getCurrentUser();
  if (!currentUser) return;

  const grid = document.getElementById('discover-grid');
  grid.innerHTML = '';

  // Build filter select
  const filterSelect = document.getElementById('filter-interest');
  filterSelect.innerHTML = '<option value="all">Tất cả sở thích</option>';
  ALL_INTERESTS.forEach(i => {
    const opt = document.createElement('option');
    opt.value = i.id;
    opt.textContent = i.emoji + ' ' + i.label;
    filterSelect.appendChild(opt);
  });

  let users = [...SAMPLE_USERS];

  // Calc match for each
  users = users.map(u => ({
    ...u,
    match: calcMatch(currentUser.interests || [], u.interests),
    commonInterests: getCommonInterests(currentUser.interests || [], u.interests),
  }));

  // Filter by interest
  if (filterInterestValue !== 'all') {
    users = users.filter(u => u.interests.includes(filterInterestValue));
  }

  // Sort
  if (filterSortValue === 'match') {
    users.sort((a, b) => b.match - a.match);
  } else if (filterSortValue === 'online') {
    users.sort((a, b) => b.isOnline - a.isOnline || b.match - a.match);
  } else if (filterSortValue === 'new') {
    users.sort((a, b) => b.joinDate.localeCompare(a.joinDate));
  }

  discoverUsers = users;

  users.forEach((u, idx) => {
    const status = getConnectionStatus(u.id);
    const card = createUserCard(u, status, idx);
    grid.appendChild(card);
  });
}

function createUserCard(u, status, idx) {
  const card = document.createElement('div');
  card.className = 'user-card';
  card.style.animationDelay = `${idx * 0.05}s`;

  let btnLabel = '+ Kết nối';
  let btnClass = 'btn-connect';
  if (status === 'friends') { btnLabel = '✓ Bạn bè'; btnClass = 'btn-connect friends'; }
  else if (status === 'pending') { btnLabel = '⏳ Đã gửi'; btnClass = 'btn-connect pending'; }

  const commonChips = u.commonInterests.slice(0, 3).map(id => {
    const interest = ALL_INTERESTS.find(i => i.id === id);
    return interest ? `<span class="interest-tag common">${interest.emoji} ${interest.label}</span>` : '';
  }).join('');

  const otherChips = u.interests.filter(id => !u.commonInterests.includes(id)).slice(0, 2).map(id => {
    const interest = ALL_INTERESTS.find(i => i.id === id);
    return interest ? `<span class="interest-tag">${interest.emoji} ${interest.label}</span>` : '';
  }).join('');

  const matchColor = u.match >= 60 ? 'var(--accent-green)' : u.match >= 30 ? 'var(--accent-orange)' : 'var(--text-secondary)';

  card.innerHTML = `
    <div class="card-banner">
      <div class="card-avatar-wrap">
        <div class="card-avatar">
          <span style="font-size:1.8rem">${u.avatar}</span>
          ${u.isOnline ? '<div class="card-online-dot"></div>' : ''}
        </div>
      </div>
    </div>
    <div class="card-body">
      <div class="card-name">${u.name} <span style="font-size:0.8rem;color:var(--text-muted);font-weight:400">${u.age} tuổi</span></div>
      <div class="card-meta">📍 ${u.location} ${u.isOnline ? '· <span style="color:var(--accent-green)">● Online</span>' : ''}</div>
      ${u.match > 0 ? `<div class="card-match" style="background:rgba(16,185,129,0.1)">🎯 ${u.match}% phù hợp · ${u.commonInterests.length} sở thích chung</div>` : ''}
      <div class="card-interests">
        ${commonChips}${otherChips}
      </div>
      <div class="card-actions">
        <button class="${btnClass}" id="connect-btn-${u.id}"
          onclick="handleConnect('${u.id}', this, event)"
          ${status === 'friends' || status === 'pending' ? '' : ''}>
          ${btnLabel}
        </button>
        <button class="btn-msg" onclick="openChatWith('${u.id}', event)">💬</button>
      </div>
    </div>
  `;
  card.addEventListener('click', (e) => {
    if (!e.target.closest('.card-actions')) showUserModal(u);
  });
  return card;
}

function filterDiscover() {
  filterInterestValue = document.getElementById('filter-interest').value;
  filterSortValue = document.getElementById('filter-sort').value;
  buildDiscoverGrid();
}

function handleConnect(userId, btn, e) {
  e.stopPropagation();
  const status = getConnectionStatus(userId);
  if (status === 'friends' || status === 'pending') return;
  sendFriendRequest(userId);
  btn.textContent = '⏳ Đã gửi';
  btn.className = 'btn-connect pending';
  currentUser = getCurrentUser();
  showToast('✨ Đã gửi lời mời kết bạn!');
}

function openChatWith(userId, e) {
  if (e) e.stopPropagation();
  showPage('chat');
  setTimeout(() => openChatWindow(userId), 100);
}

// ============================================================
// USER MODAL
// ============================================================
function showUserModal(u) {
  const status = getConnectionStatus(u.id);
  let btnLabel = '+ Kết nối';
  if (status === 'friends') btnLabel = '✓ Bạn bè';
  else if (status === 'pending') btnLabel = '⏳ Đã gửi';

  const interestChips = u.interests.map(id => {
    const interest = ALL_INTERESTS.find(i => i.id === id);
    const isCommon = (currentUser.interests || []).includes(id);
    return interest ? `<span class="interest-tag ${isCommon ? 'common' : ''}">${interest.emoji} ${interest.label}</span>` : '';
  }).join('');

  document.getElementById('user-modal-content').innerHTML = `
    <div class="user-modal-hero">
      <div class="user-modal-avatar-wrap">
        <div class="user-modal-avatar"><span style="font-size:2.2rem">${u.avatar}</span></div>
      </div>
    </div>
    <div class="user-modal-body">
      <div class="user-modal-name">${u.name} <span style="font-size:0.85rem;color:var(--text-muted);font-weight:400">${u.age} tuổi</span></div>
      <div class="user-modal-meta">📍 ${u.location} · ${u.isOnline ? '<span style="color:var(--accent-green)">● Đang online</span>' : 'Offline'}</div>
      ${u.match > 0 ? `<div class="user-modal-match">🎯 ${u.match}% phù hợp · ${u.commonInterests.length} sở thích chung</div>` : ''}
      <p class="user-modal-bio">${u.bio || 'Chưa có giới thiệu'}</p>
      <div class="user-modal-interests">${interestChips}</div>
      <div class="user-modal-actions">
        <button class="btn-primary" style="flex:1" onclick="handleConnect('${u.id}', this, event);closeUserModal()"
          ${status === 'friends' ? 'disabled' : ''}>
          ${btnLabel}
        </button>
        <button class="btn-secondary" onclick="openChatWith('${u.id}');closeUserModal()">💬 Nhắn tin</button>
      </div>
    </div>
  `;
  document.getElementById('user-modal').classList.remove('hidden');
}

function closeUserModal() {
  document.getElementById('user-modal').classList.add('hidden');
}

// ============================================================
// FRIENDS PAGE
// ============================================================
function buildFriendsPage() {
  currentUser = getCurrentUser();
  if (!currentUser) return;

  const friends = currentUser.friends || [];
  const received = currentUser.receivedRequests || [];
  const suggestions = SAMPLE_USERS.filter(u =>
    !friends.includes(u.id) &&
    !received.includes(u.id) &&
    !(currentUser.sentRequests || []).includes(u.id) &&
    calcMatch(currentUser.interests || [], u.interests) > 20
  ).slice(0, 6);

  document.getElementById('friends-count').textContent = friends.length;
  document.getElementById('requests-count').textContent = received.length;

  updateBadges();

  // Friends list
  const listView = document.getElementById('friends-list-view');
  listView.innerHTML = '';
  if (friends.length === 0) {
    listView.innerHTML = '<div style="text-align:center;color:var(--text-muted);padding:40px">Chưa có bạn bè nào. Hãy khám phá và kết nối!</div>';
  } else {
    friends.forEach(id => {
      const u = SAMPLE_USERS.find(u => u.id === id);
      if (!u) return;
      const match = calcMatch(currentUser.interests || [], u.interests);
      const card = document.createElement('div');
      card.className = 'friend-card';
      card.innerHTML = `
        <div class="friend-avatar"><span>${u.avatar}</span></div>
        <div class="friend-info">
          <div class="friend-name">${u.name}</div>
          <div class="friend-match">🎯 ${match}% phù hợp</div>
          <div class="friend-meta">📍 ${u.location} ${u.isOnline ? '· <span style="color:var(--accent-green)">Online</span>' : ''}</div>
        </div>
        <div class="friend-actions">
          <button class="btn-icon btn-icon--msg" onclick="openChatWith('${u.id}')" title="Nhắn tin">💬</button>
        </div>
      `;
      card.style.cursor = 'pointer';
      card.addEventListener('click', (e) => {
        if (!e.target.closest('.friend-actions')) {
          const uWithMatch = { ...u, match, commonInterests: getCommonInterests(currentUser.interests || [], u.interests) };
          showUserModal(uWithMatch);
        }
      });
      listView.appendChild(card);
    });
  }

  // Requests
  const reqView = document.getElementById('friends-requests-view');
  reqView.innerHTML = '';
  if (received.length === 0) {
    reqView.innerHTML = '<div style="text-align:center;color:var(--text-muted);padding:40px">Không có lời mời nào</div>';
  } else {
    received.forEach(id => {
      const u = SAMPLE_USERS.find(u => u.id === id);
      if (!u) return;
      const match = calcMatch(currentUser.interests || [], u.interests);
      const card = document.createElement('div');
      card.className = 'friend-card';
      card.innerHTML = `
        <div class="friend-avatar"><span>${u.avatar}</span></div>
        <div class="friend-info">
          <div class="friend-name">${u.name}</div>
          <div class="friend-match">🎯 ${match}% phù hợp</div>
          <div class="friend-meta">Muốn kết bạn với bạn</div>
        </div>
        <div class="friend-actions">
          <button class="btn-icon btn-icon--accept" onclick="handleAcceptRequest('${id}')" title="Chấp nhận">✓</button>
          <button class="btn-icon btn-icon--decline" onclick="handleDeclineRequest('${id}')" title="Từ chối">✕</button>
        </div>
      `;
      reqView.appendChild(card);
    });
  }

  // Suggestions
  const sugView = document.getElementById('friends-suggestions-view');
  sugView.innerHTML = '';
  suggestions.forEach(u => {
    const match = calcMatch(currentUser.interests || [], u.interests);
    const card = document.createElement('div');
    card.className = 'friend-card';
    const status = getConnectionStatus(u.id);
    card.innerHTML = `
      <div class="friend-avatar"><span>${u.avatar}</span></div>
      <div class="friend-info">
        <div class="friend-name">${u.name}</div>
        <div class="friend-match">🎯 ${match}% phù hợp</div>
        <div class="friend-meta">📍 ${u.location}</div>
      </div>
      <div class="friend-actions">
        <button class="btn-primary btn-sm" id="sug-btn-${u.id}"
          onclick="handleSuggestionConnect('${u.id}', this)"
          ${status === 'pending' ? 'disabled' : ''}>
          ${status === 'pending' ? '⏳' : '+ Kết nối'}
        </button>
      </div>
    `;
    sugView.appendChild(card);
  });
}

function switchFriendTab(tab, el) {
  document.querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('friends-list-view').classList.add('hidden');
  document.getElementById('friends-requests-view').classList.add('hidden');
  document.getElementById('friends-suggestions-view').classList.add('hidden');
  document.getElementById('friends-' + tab + '-view').classList.remove('hidden');
}

function handleAcceptRequest(userId) {
  acceptFriendRequest(userId);
  currentUser = getCurrentUser();
  buildFriendsPage();
  buildChatList();
  showToast('🎉 Đã chấp nhận lời mời kết bạn!');
}

function handleDeclineRequest(userId) {
  declineFriendRequest(userId);
  currentUser = getCurrentUser();
  buildFriendsPage();
  showToast('Đã từ chối lời mời');
}

function handleSuggestionConnect(userId, btn) {
  sendFriendRequest(userId);
  btn.textContent = '⏳';
  btn.disabled = true;
  currentUser = getCurrentUser();
  showToast('✨ Đã gửi lời mời kết bạn!');
}

// ============================================================
// BADGES
// ============================================================
function updateBadges() {
  currentUser = getCurrentUser();
  if (!currentUser) return;
  const received = (currentUser.receivedRequests || []).length;

  const badge = document.getElementById('friends-badge');
  const bnavBadge = document.getElementById('bnav-friends-badge');
  if (received > 0) {
    badge.textContent = received;
    badge.classList.remove('hidden');
    bnavBadge.textContent = received;
    bnavBadge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
    bnavBadge.classList.add('hidden');
  }
}

// ============================================================
// PROFILE PAGE
// ============================================================
function buildProfilePage() {
  currentUser = getCurrentUser();
  if (!currentUser) return;

  // Avatar
  const avatar = document.getElementById('profile-avatar');
  if (avatar) {
    avatar.innerHTML = '';
    const span = document.createElement('span');
    span.style.fontSize = '3rem';
    span.textContent = currentUser.avatar || '😎';
    avatar.appendChild(span);
  }

  document.getElementById('profile-name').textContent = currentUser.name;
  document.getElementById('profile-location').textContent = '📍 ' + (currentUser.location || 'Việt Nam');

  // Stats
  document.getElementById('stat-friends').textContent = (currentUser.friends || []).length;
  document.getElementById('stat-interests').textContent = (currentUser.interests || []).length;
  const totalUsers = SAMPLE_USERS.length;
  const matches = SAMPLE_USERS.filter(u => calcMatch(currentUser.interests || [], u.interests) >= 40).length;
  document.getElementById('stat-matches').textContent = matches;

  // Bio
  document.getElementById('profile-bio-display').textContent = currentUser.bio || 'Chưa có giới thiệu. Hãy thêm bio của bạn!';

  // Interests
  const interestsDisplay = document.getElementById('profile-interests-display');
  interestsDisplay.innerHTML = '';
  (currentUser.interests || []).forEach(id => {
    const interest = ALL_INTERESTS.find(i => i.id === id);
    if (interest) {
      const chip = document.createElement('div');
      chip.className = 'interest-display-chip';
      chip.innerHTML = `<span>${interest.emoji}</span><span>${interest.label}</span>`;
      interestsDisplay.appendChild(chip);
    }
  });

  // Sidebar
  updateSidebar();
}

function editBio() {
  const bio = currentUser.bio || '';
  document.getElementById('bio-textarea').value = bio;
  document.getElementById('bio-edit-area').classList.remove('hidden');
  document.getElementById('edit-bio-btn').classList.add('hidden');
}

function cancelEditBio() {
  document.getElementById('bio-edit-area').classList.add('hidden');
  document.getElementById('edit-bio-btn').classList.remove('hidden');
}

function saveBio() {
  const bio = document.getElementById('bio-textarea').value.trim();
  updateCurrentUser({ bio });
  currentUser = getCurrentUser();
  document.getElementById('profile-bio-display').textContent = bio || 'Chưa có giới thiệu';
  cancelEditBio();
  showToast('✅ Đã lưu bio!');
}

function editInterests() {
  const modal = document.getElementById('interests-modal');
  modal.classList.remove('hidden');
  const tempSelected = [...(currentUser.interests || [])];
  buildInterestsGrid('modal-interests-grid', tempSelected, (id, chip, arr) => {
    const idx = arr.indexOf(id);
    if (idx === -1) { arr.push(id); chip.classList.add('selected'); }
    else { arr.splice(idx, 1); chip.classList.remove('selected'); }
    modal._selectedInterests = arr;
  });
  modal._selectedInterests = [...tempSelected];
}

function saveInterests() {
  const modal = document.getElementById('interests-modal');
  const interests = modal._selectedInterests || currentUser.interests || [];
  updateCurrentUser({ interests });
  currentUser = getCurrentUser();
  buildProfilePage();
  closeInterestsModal();
  showToast('✅ Đã cập nhật sở thích!');
}

function closeInterestsModal() {
  document.getElementById('interests-modal').classList.add('hidden');
}

// ============================================================
// TOAST
// ============================================================
function showToast(msg, duration = 3000) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.add('hidden'), duration);
}
