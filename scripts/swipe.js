const passBtn = document.querySelector('.button--pass');
const likeBtn = document.querySelector('.button--like');
const prospects = [...document.querySelectorAll('.prospect')];
const chatBtn = document.querySelector('.button--chat');
const chatPopup = document.getElementById('chatPopup');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatMessages = document.getElementById('chatMessages');
let currentIndex = 0;

prospects.forEach((p, i) => {
  p.style.display = 'block';
  p.style.zIndex = prospects.length - i;
  p.classList.remove(
    'prospect--current', 'swipe-left', 'swipe-right',
    'prospect--passed', 'prospect--liked', 'prospect--behind'
  );
});
if (prospects.length) {
  prospects[0].classList.add('prospect--current');
}


function handleSwipe(direction) {
  const current = prospects[currentIndex];
  if (!current) return;

  prospects.forEach(p => p.classList.remove('prospect--behind'));
  if (prospects[currentIndex + 1]) {
    prospects[currentIndex + 1].classList.add('prospect--behind');
  }

  current.classList.add(
    direction === 'left' ? 'swipe-left' : 'swipe-right', 
    direction === 'left' ? 'prospect--passed' : 'prospect--liked'
  );

  setTimeout(() => {
    current.classList.remove('prospect--current', 'swipe-left', 'swipe-right');
    current.style.zIndex = 0;

    currentIndex++;
    prospects.forEach((p, i) => {
      p.style.display = i === currentIndex || i === currentIndex + 1 ? 'block' : 'none';
    });
    
    const next = prospects[currentIndex];
    if (next) {
      next.classList.add('prospect--current');
    } else {
      document.getElementById('noMoreModal').style.display = 'flex';
    }
  }, 100);
}

passBtn.onclick = () => handleSwipe('left');
likeBtn.onclick = () => handleSwipe('right');

chatBtn.onclick = () => chatPopup.classList.toggle('visible');

chatSend.onclick = () => {
  const text = chatInput.value.trim();
  if (!text) return;
  const msg = document.createElement('div');
  msg.className = 'chat-bubble';
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatInput.value = '';
  chatMessages.scrollTop = chatMessages.scrollHeight;
};

function closeWarning(id) {
  const el = document.getElementById(id);
  if (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(-50%) scale(0.95)';
    setTimeout(() => el.remove(), 300);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const noMoreModal = document.getElementById('noMoreModal');
  const closeNoMoreModal = document.getElementById('closeNoMoreModal');
  const openPremiumFromEmpty = document.getElementById('openPremiumFromEmpty');
  const premiumModal = document.getElementById('premiumModal');
  const closePremium = document.getElementById('closePremium');

  if (closeNoMoreModal) {
    closeNoMoreModal.onclick = () => {
      noMoreModal.style.display = 'none';
    };
  }

  if (openPremiumFromEmpty) {
    openPremiumFromEmpty.onclick = () => {
      noMoreModal.style.display = 'none';
      if (premiumModal) premiumModal.style.display = 'flex';
    };
  }

  if (closePremium) {
    closePremium.onclick = () => {
      window.location.href = 'homepage.html';
    };
  }

  window.onclick = (e) => {
    if (e.target === noMoreModal) noMoreModal.style.display = 'none';
    if (e.target === premiumModal) premiumModal.style.display = 'none';
  };
});

