/* Đăng nhập / đăng xuất giả lập */
function openAuthModal() {
  const modal = document.getElementById('auth-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  syncAuthView();
}

function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const val = document.getElementById('auth-user-input').value.trim();
  loggedInUser = val.includes('@') ? val.split('@')[0] : val;
  document.getElementById('header-user-name').textContent = loggedInUser;
  saveState();
  syncAuthView();
  closeAuthModal();
  showToast(`✦ Xin chào ${loggedInUser}!`);
}

function handleLogout() {
  loggedInUser = null;
  document.getElementById('header-user-name').textContent = '';
  saveState();
  syncAuthView();
  closeAuthModal();
  showToast('Đã đăng xuất tài khoản');
}

function syncAuthView() {
  const guest = document.getElementById('auth-guest-view');
  const member = document.getElementById('auth-member-view');
  if (loggedInUser) {
    guest.classList.add('hidden');
    member.classList.remove('hidden');
    document.getElementById('member-welcome-text').textContent = `Xin chào, ${loggedInUser}`;
  } else {
    guest.classList.remove('hidden');
    member.classList.add('hidden');
  }
}
