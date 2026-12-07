// ============================================================
// data.js – Data management & sample users for HobbyConnect
// ============================================================

// ---- All available interests ----
const ALL_INTERESTS = [
  { id: 'music', label: 'Âm nhạc', emoji: '🎵' },
  { id: 'gaming', label: 'Gaming', emoji: '🎮' },
  { id: 'travel', label: 'Du lịch', emoji: '✈️' },
  { id: 'food', label: 'Ẩm thực', emoji: '🍜' },
  { id: 'sports', label: 'Thể thao', emoji: '⚽' },
  { id: 'art', label: 'Nghệ thuật', emoji: '🎨' },
  { id: 'reading', label: 'Đọc sách', emoji: '📚' },
  { id: 'movies', label: 'Phim ảnh', emoji: '🎬' },
  { id: 'fitness', label: 'Thể dục', emoji: '💪' },
  { id: 'cooking', label: 'Nấu ăn', emoji: '👨‍🍳' },
  { id: 'photography', label: 'Nhiếp ảnh', emoji: '📸' },
  { id: 'anime', label: 'Anime', emoji: '⛩️' },
  { id: 'dance', label: 'Nhảy múa', emoji: '💃' },
  { id: 'tech', label: 'Công nghệ', emoji: '💻' },
  { id: 'fashion', label: 'Thời trang', emoji: '👗' },
  { id: 'pets', label: 'Thú cưng', emoji: '🐾' },
  { id: 'nature', label: 'Thiên nhiên', emoji: '🌿' },
  { id: 'yoga', label: 'Yoga', emoji: '🧘' },
  { id: 'coffee', label: 'Cà phê', emoji: '☕' },
  { id: 'cycling', label: 'Đạp xe', emoji: '🚴' },
  { id: 'karaoke', label: 'Karaoke', emoji: '🎤' },
  { id: 'board_games', label: 'Board Game', emoji: '🎲' },
  { id: 'swimming', label: 'Bơi lội', emoji: '🏊' },
  { id: 'hiking', label: 'Leo núi', emoji: '🏔️' },
];

// ---- Emoji avatars for selection ----
const AVATAR_EMOJIS = ['😎', '🦊', '🐼', '🦁', '🐸', '🐯', '🦄', '🐻', '🌟', '🎭', '🦋', '🌈'];

// ---- Sample users (simulated nearby) ----
const SAMPLE_USERS = [
  {
    id: 'u001',
    name: 'Hoàng Hảo',
    username: 'hoanghaobedefc',
    age: 22,
    location: 'Hà Nội, 1.2km',
    avatar: '🦊',
    bio: 'Mình là người yêu âm nhạc và nhiếp ảnh. Cuối tuần thường đạp xe khám phá Hà Nội ☀️',
    interests: ['music', 'photography', 'cycling', 'coffee', 'travel'],
    isOnline: true,
    joinDate: '2024-01-15'
  },
  {
    id: 'u002',
    name: 'Bá Tiến',
    username: 'batien yeu hoanghao',
    age: 24,
    location: 'Hà Nội, 2.5km',
    avatar: '🦋',
    bio: 'Book lover ❤️ Mình đọc gần 50 cuốn/năm. Cũng rất thích phim indie và yoga buổi sáng.',
    interests: ['reading', 'movies', 'yoga', 'coffee', 'art'],
    isOnline: true,
    joinDate: '2024-02-20'
  },
  {
    id: 'u003',
    name: 'Thanh Hải',
    username: 'hai gamer',
    age: 21,
    location: 'Hà Nội, 3.1km',
    avatar: '🐯',
    bio: 'Pro gamer không chuyên 😂 Chơi mọi thứ từ MOBA đến FPS. Main top lane.',
    interests: ['gaming', 'tech', 'anime', 'board_games', 'food'],
    isOnline: false,
    joinDate: '2024-03-05'
  },
  {
    id: 'u004',
    name: 'Lan Anh',
    username: 'lananh_dance',
    age: 23,
    location: 'Hà Nội, 0.8km',
    avatar: '🌈',
    bio: 'Giáo viên nhảy. Yêu Latin và Contemporary. Mình tin rằng ai cũng có thể nhảy đẹp 💃',
    interests: ['dance', 'music', 'fitness', 'yoga', 'fashion'],
    isOnline: true,
    joinDate: '2024-01-28'
  },
  {
    id: 'u005',
    name: 'Hùng Mạnh',
    username: 'hungmanh_fit',
    age: 26,
    location: 'Hà Nội, 4.2km',
    avatar: '💪',
    bio: 'Personal trainer. Yêu thể thao, leo núi và ăn uống healthy. Cùng chinh phục thử thách nào!',
    interests: ['fitness', 'sports', 'hiking', 'cycling', 'cooking', 'nature'],
    isOnline: false,
    joinDate: '2024-04-10'
  },
  {
    id: 'u006',
    name: 'Phương Linh',
    username: 'phuonglinh.photo',
    age: 25,
    location: 'Hà Nội, 1.9km',
    avatar: '📸',
    bio: 'Nhiếp ảnh gia tự do. Chuyên chụp portrait và street. Instagram: @phuonglinh_lens',
    interests: ['photography', 'travel', 'art', 'coffee', 'nature', 'fashion'],
    isOnline: true,
    joinDate: '2024-02-14'
  },
  {
    id: 'u007',
    name: 'Tuấn Kiệt',
    username: 'kiet_dev',
    age: 23,
    location: 'Hà Nội, 2.8km',
    avatar: '💻',
    bio: 'Backend dev. Code ban ngày, game ban đêm. Thích anime slice-of-life và cà phê đen ☕',
    interests: ['tech', 'gaming', 'anime', 'coffee', 'reading'],
    isOnline: true,
    joinDate: '2024-03-18'
  },
  {
    id: 'u008',
    name: 'Mai Chi',
    username: 'maichi_chef',
    age: 27,
    location: 'Hà Nội, 3.7km',
    avatar: '👨‍🍳',
    bio: 'Đầu bếp nghiệp dư. Thích thử nghiệm công thức mới mỗi cuối tuần. Food blogger tập sự 🍳',
    interests: ['cooking', 'food', 'travel', 'photography', 'coffee'],
    isOnline: false,
    joinDate: '2024-05-02'
  },
  {
    id: 'u009',
    name: 'Trọng Nghĩa',
    username: 'nghia_music',
    age: 20,
    location: 'Hà Nội, 0.5km',
    avatar: '🎵',
    bio: 'Sinh viên nhạc viện. Chơi piano và guitar. Đam mê jazz và lo-fi. Tìm bạn jam nhạc cùng!',
    interests: ['music', 'art', 'karaoke', 'coffee', 'movies'],
    isOnline: true,
    joinDate: '2024-06-01'
  },
  {
    id: 'u010',
    name: 'Bảo Ngọc',
    username: 'ngoc.pet',
    age: 22,
    location: 'Hà Nội, 5.1km',
    avatar: '🐾',
    bio: 'Mình có 2 chú mèo siêu cute! Yêu thiên nhiên, hiking và chụp ảnh cùng thú cưng 🐱',
    interests: ['pets', 'nature', 'hiking', 'photography', 'yoga'],
    isOnline: false,
    joinDate: '2024-04-25'
  },
  {
    id: 'u011',
    name: 'Công Danh',
    username: 'danh_sport',
    age: 25,
    location: 'Hà Nội, 2.1km',
    avatar: '⚽',
    bio: 'Cầu thủ phủi cuối tuần. Mê bóng đá, bơi lội và xem F1. Lịch tụ tập chill weekend!',
    interests: ['sports', 'swimming', 'fitness', 'gaming', 'food'],
    isOnline: true,
    joinDate: '2024-03-30'
  },
  {
    id: 'u012',
    name: 'Diệu Linh',
    username: 'dieulinhtravel',
    age: 28,
    location: 'Hà Nội, 6.3km',
    avatar: '✈️',
    bio: 'Đã đặt chân đến 15 tỉnh thành! Mình yêu du lịch bụi, khám phá văn hóa địa phương và thử đặc sản mới.',
    interests: ['travel', 'food', 'photography', 'hiking', 'nature'],
    isOnline: true,
    joinDate: '2024-02-08'
  }
];

// ---- LocalStorage helpers ----
const LS = {
  get: (key) => {
    try { return JSON.parse(localStorage.getItem('hc_' + key)); }
    catch { return null; }
  },
  set: (key, val) => localStorage.setItem('hc_' + key, JSON.stringify(val)),
  remove: (key) => localStorage.removeItem('hc_' + key),
};

// ---- Auth & User DB ----
function getUsers() { return LS.get('users') || {}; }
function saveUsers(users) { LS.set('users', users); }

function getCurrentUser() { return LS.get('currentUser'); }
function setCurrentUser(user) { LS.set('currentUser', user); }
function clearCurrentUser() { LS.remove('currentUser'); }

function registerUser(data) {
  const users = getUsers();
  if (users[data.username]) return { ok: false, msg: 'Tên đăng nhập đã tồn tại!' };
  const user = {
    ...data,
    id: 'user_' + Date.now(),
    friends: [],
    sentRequests: [],
    receivedRequests: [],
    interests: [],
    avatar: AVATAR_EMOJIS[0],
    bio: '',
    joinDate: new Date().toISOString().split('T')[0],
    messages: {},
  };
  users[data.username] = user;
  saveUsers(users);
  return { ok: true, user };
}

function loginUser(username, password) {
  const users = getUsers();
  const user = users[username];
  if (!user) return { ok: false, msg: 'Tài khoản không tồn tại!' };
  if (user.password !== password) return { ok: false, msg: 'Mật khẩu không đúng!' };
  setCurrentUser(user);
  return { ok: true, user };
}

function updateCurrentUser(updates) {
  const users = getUsers();
  const cu = getCurrentUser();
  if (!cu || !users[cu.username]) return;
  Object.assign(users[cu.username], updates);
  saveUsers(users);
  setCurrentUser(users[cu.username]);
  return users[cu.username];
}

// ---- Friends ----
function sendFriendRequest(toUserId) {
  const cu = getCurrentUser();
  const users = getUsers();
  const user = users[cu.username];
  if (!user.sentRequests) user.sentRequests = [];
  if (!user.sentRequests.includes(toUserId)) user.sentRequests.push(toUserId);
  users[cu.username] = user;
  saveUsers(users);
  setCurrentUser(user);
}

function acceptFriendRequest(fromUserId) {
  const cu = getCurrentUser();
  const users = getUsers();
  const user = users[cu.username];
  user.receivedRequests = (user.receivedRequests || []).filter(id => id !== fromUserId);
  if (!user.friends) user.friends = [];
  if (!user.friends.includes(fromUserId)) user.friends.push(fromUserId);
  users[cu.username] = user;
  saveUsers(users);
  setCurrentUser(user);
}

function declineFriendRequest(fromUserId) {
  const cu = getCurrentUser();
  const users = getUsers();
  const user = users[cu.username];
  user.receivedRequests = (user.receivedRequests || []).filter(id => id !== fromUserId);
  users[cu.username] = user;
  saveUsers(users);
  setCurrentUser(user);
}

function removeFriend(friendId) {
  const cu = getCurrentUser();
  const users = getUsers();
  const user = users[cu.username];
  user.friends = (user.friends || []).filter(id => id !== friendId);
  users[cu.username] = user;
  saveUsers(users);
  setCurrentUser(user);
}

// ---- Get status with sample user ----
function getConnectionStatus(targetId) {
  const cu = getCurrentUser();
  if (!cu) return 'none';
  if ((cu.friends || []).includes(targetId)) return 'friends';
  if ((cu.sentRequests || []).includes(targetId)) return 'pending';
  return 'none';
}

// ---- Calculate match % ----
function calcMatch(myInterests, theirInterests) {
  if (!myInterests.length || !theirInterests.length) return 0;
  const common = myInterests.filter(i => theirInterests.includes(i));
  const union = new Set([...myInterests, ...theirInterests]);
  return Math.round((common.length / union.size) * 100);
}

function getCommonInterests(myInterests, theirInterests) {
  return myInterests.filter(i => theirInterests.includes(i));
}

// ---- Messages ----
function getMessages(partnerId) {
  const cu = getCurrentUser();
  const users = getUsers();
  const user = users[cu.username];
  return (user.messages || {})[partnerId] || [];
}

function saveMessage(partnerId, msg) {
  const cu = getCurrentUser();
  const users = getUsers();
  const user = users[cu.username];
  if (!user.messages) user.messages = {};
  if (!user.messages[partnerId]) user.messages[partnerId] = [];
  user.messages[partnerId].push(msg);
  users[cu.username] = user;
  saveUsers(users);
  setCurrentUser(user);
}

function getLastMessage(partnerId) {
  const msgs = getMessages(partnerId);
  return msgs[msgs.length - 1] || null;
}

// ---- Init sample chat messages ----
function initSampleMessages() {
  const cu = getCurrentUser();
  if (!cu) return;
  const users = getUsers();
  const user = users[cu.username];
  if (!user.messages) user.messages = {};

  const friends = cu.friends || [];
  const SAMPLE_MSGS = {
    'u001': [
      { from: 'u001', text: 'Chào bạn! Thấy mình có chung sở thích âm nhạc nhỉ 🎵', time: new Date(Date.now() - 3600000).toISOString() },
      { from: 'me', text: 'Ừ đúng rồi! Bạn thích thể loại gì vậy?', time: new Date(Date.now() - 3500000).toISOString() },
      { from: 'u001', text: 'Mình thích indie và lo-fi lắm! Bạn biết Hà Anh Tuấn không?', time: new Date(Date.now() - 3400000).toISOString() },
    ],
    'u004': [
      { from: 'u004', text: 'Bạn có muốn thử học nhảy không? Mình dạy miễn phí! 💃', time: new Date(Date.now() - 7200000).toISOString() },
      { from: 'me', text: 'Wow nghe hay quá! Cuối tuần này bạn có rảnh không?', time: new Date(Date.now() - 7100000).toISOString() },
    ],
  };

  friends.forEach(fId => {
    if (!user.messages[fId] && SAMPLE_MSGS[fId]) {
      user.messages[fId] = SAMPLE_MSGS[fId];
    }
  });

  users[cu.username] = user;
  saveUsers(users);
  setCurrentUser(user);
}
