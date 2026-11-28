/* Liên hệ: gửi lời nhắn */
function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  e.target.reset();
  showToast(`✦ Cảm ơn ${name}! Studio mochi.crochi đã nhận lời nhắn.`);
}
