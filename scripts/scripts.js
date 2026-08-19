document.addEventListener('DOMContentLoaded', function() {
    // Menu Toggle Functionality
    const menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            const navLinks = document.getElementById('navLinks');
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });
    }

    // Premium Modal Functionality
    const premiumModal = document.getElementById('premiumModal');
    if (premiumModal) {
        const openBtn = document.getElementById('openPremiumModal');
        const closeBtn = premiumModal.querySelector('.close');

        if (openBtn) {
            openBtn.onclick = function(e) {
                e.preventDefault();
                premiumModal.style.display = "block";
            };
        }

        if (closeBtn) {
            closeBtn.onclick = function() {
                premiumModal.style.display = "none";
            };
        }

        window.onclick = function(e) {
            if (e.target === premiumModal) {
                premiumModal.style.display = "none";
            }
        };
    }

    // Login Modal Functionality
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        document.getElementById('show-login').onclick = () => loginModal.style.display = 'flex';
        document.getElementById('closeModal').onclick = () => loginModal.style.display = 'none';
        window.onclick = e => { if (e.target === loginModal) loginModal.style.display = 'none'; };
        document.getElementById('signupbtn').onclick = () => {
            loginModal.style.display = 'none';
            alert("Signed-up successfully!");
        };
        document.getElementById('signInBtn').onclick = () => window.location.href = 'profile.html';
    }

    // Swiping Functionality
    const passBtn = document.querySelector('.button--pass');
    const likeBtn = document.querySelector('.button--like');
    const prospects = [...document.querySelectorAll('.prospect')];
    const chatBtn = document.querySelector('.button--chat');
    const chatPopup = document.getElementById('chatPopup');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatMessages = document.getElementById('chatMessages');
    let currentIndex = 0;

    if (prospects.length > 0) {
        prospects.forEach((p, i) => {
            p.style.display = 'block';
            p.style.zIndex = prospects.length - i;
            p.classList.remove(
                'prospect--current', 'swipe-left', 'swipe-right',
                'prospect--passed', 'prospect--liked', 'prospect--behind'
            );
        });
        
        prospects[0].classList.add('prospect--current');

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

        if (passBtn) passBtn.onclick = () => handleSwipe('left');
        if (likeBtn) likeBtn.onclick = () => handleSwipe('right');
    }

    // Chat Popup Functionality
    if (chatBtn) chatBtn.onclick = () => chatPopup.classList.toggle('visible');

    if (chatSend) {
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
    }

    // No More Matches Modal
    const noMoreModal = document.getElementById('noMoreModal');
    if (noMoreModal) {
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
                window.location.href = 'Jating app homepage.html';
            };
        }

        window.onclick = (e) => {
            if (e.target === noMoreModal) noMoreModal.style.display = 'none';
            if (e.target === premiumModal) premiumModal.style.display = 'none';
        };
    }

    // Matches and Chat Functionality
    const likedMatches = [
        { name: "Prins", age: 19, image: "assets/prins.jpg" },
        { name: "Maki", age: 37, image: "assets/maki.jfif" },
        { name: "Jogi", age: 26, image: "assets/jogi.jpg" },
        { name: "Kurt", age: 60, image: "assets/kurt.jpg" },
        { name: "Grijalde", age: 39, image: "assets/grijalde.jpg" },
        { name: "Andrei", age: 50, image: "assets/andrei.jpg" },
        { name: "Jeromie", age: 1462, image: "assets/jeromie.jpg" }
    ];

    const likedMatchesList = document.getElementById('likedMatchesList');
    const chatModal = document.getElementById('chatModal');
    const closeChatModal = document.getElementById('closeChatModal');
    const chatPartnerName = document.getElementById('chatPartnerName');
    const chatMessagesModal = document.getElementById('chatMessagesModal');
    const chatInputModal = document.getElementById('chatInputModal');
    const sendChatMessageModal = document.getElementById('sendChatMessageModal');

    function loadLikedMatches() {
        if (!likedMatchesList) return;
        
        likedMatchesList.innerHTML = '';
        likedMatches.forEach(match => {
            const listItem = document.createElement('li');
            listItem.className = 'match-item';
            listItem.innerHTML = `
                <img src="${match.image}" alt="${match.name}">
                <div class="match-info">
                    <h3>${match.name}, ${match.age}</h3>
                    <p>You liked each other!</p>
                </div>
                <button class="message-button" data-name="${match.name}">Message</button>
            `;
            likedMatchesList.appendChild(listItem);
        });

        document.querySelectorAll('.message-button').forEach(button => {
            button.addEventListener('click', openChatModal);
        });
    }

    function openChatModal(event) {
        const partnerName = event.target.dataset.name;
        chatPartnerName.textContent = `Chat with ${partnerName}`;
        chatMessagesModal.innerHTML = ''; 
        chatInputModal.value = ''; 
        chatModal.style.display = 'flex';
    }

    if (closeChatModal) {
        closeChatModal.onclick = () => {
            chatModal.style.display = 'none';
        };
    }

    window.addEventListener('click', (event) => {
        if (event.target === chatModal) {
            chatModal.style.display = 'none';
        }
    });

    if (sendChatMessageModal) {
        sendChatMessageModal.onclick = () => {
            const messageText = chatInputModal.value.trim();
            if (messageText) {
                const messageBubble = document.createElement('div');
                messageBubble.className = 'chat-bubble-modal';
                messageBubble.textContent = messageText;
                chatMessagesModal.appendChild(messageBubble);
                chatInputModal.value = '';
                chatMessagesModal.scrollTop = chatMessagesModal.scrollHeight;
            }
        };
    }

    if (chatInputModal) {
        chatInputModal.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessageModal.click();
            }
        });
    }

    // Stats Counter Animation
    document.querySelectorAll('.stat').forEach(stat => {
        let animationId = null;

        const formatNumber = (val, format = "", suffix = "") => {
            switch (format) {
                case "M+":
                    return val.toFixed(1) + "M+";
                case "M":
                    return val.toFixed(1) + "M";
                case "₱":
                    const valueInMillions = val / 1_000_000;
                    const rounded = Math.round(valueInMillions);
                    return `₱${rounded}${suffix}`;
                default: return val;
            }
        };

        const startCounting = () => {
            cancelAnimationFrame(animationId);

            const startValue = 0;
            const target = parseFloat(stat.dataset.target);
            const format = stat.dataset.format;
            const suffix = stat.dataset.suffix || "";
            const duration = 1000;
            const startTime = performance.now();

            const animate = (timestamp) => {
                const elapsed = timestamp - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const currentValue = startValue + (target - startValue) * progress;

                stat.textContent = formatNumber(currentValue, format, suffix);

                if (progress < 1) {
                    animationId = requestAnimationFrame(animate);
                }
            };

            animationId = requestAnimationFrame(animate);
        };

        const resetCounting = () => {
            cancelAnimationFrame(animationId);
            stat.textContent = "0";
        };

        stat.addEventListener("mouseenter", startCounting);
        stat.addEventListener("mouseleave", resetCounting);
    });

    // Warning Close Function
    function closeWarning(id) {
        const el = document.getElementById(id);
        if (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(-50%) scale(0.95)';
            setTimeout(() => el.remove(), 300);
        }
    }

    window.closeWarning = closeWarning;

    // Initialize matches when DOM is loaded
    loadLikedMatches();
});