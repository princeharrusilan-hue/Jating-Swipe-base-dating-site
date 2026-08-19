const modal = document.getElementById('loginModal');
document.getElementById('show-login').onclick = () => modal.style.display = 'flex';
document.getElementById('closeModal').onclick = () => modal.style.display = 'none';
window.onclick = e => { if (e.target === modal) modal.style.display = 'none'; };
document.getElementById('signupbtn').onclick = () => {
  modal.style.display = 'none';
  alert("Signed-up! successful!");
};
document.getElementById('signInBtn').onclick = () => window.location.href = 'profile.html';
