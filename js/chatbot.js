/* ============================================
   CEM ONCAD - ASSISTANT IA (Claude Sonnet 4)
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    const chatToggle = document.getElementById('chatToggle');
    const chatPanel = document.getElementById('chatPanel');
    const chatClose = document.getElementById('chatClose');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatMessages = document.getElementById('chatMessages');

    if (!chatToggle || !chatPanel) return;

    let conversationHistory = [];
    let isOpen = false;

    // ==================== TOGGLE PANEL ====================
    chatToggle.addEventListener('click', function () {
        isOpen = !isOpen;
        chatPanel.classList.toggle('open', isOpen);
        chatToggle.classList.toggle('active', isOpen);
        if (isOpen && chatInput) {
            setTimeout(() => chatInput.focus(), 300);
        }
    });

    chatClose.addEventListener('click', function () {
        isOpen = false;
        chatPanel.classList.remove('open');
        chatToggle.classList.remove('active');
    });

    // Fermer au clic en dehors
    document.addEventListener('click', function (e) {
        if (isOpen && !chatPanel.contains(e.target) && !chatToggle.contains(e.target)) {
            isOpen = false;
            chatPanel.classList.remove('open');
            chatToggle.classList.remove('active');
        }
    });

    // ==================== ENVOI DU MESSAGE ====================
    async function sendMessage() {
        const message = chatInput.value.trim();
        if (!message || chatSend.disabled) return;

        chatInput.value = '';
        chatSend.disabled = true;

        addMessage(message, 'user');
        conversationHistory.push({ role: 'user', content: message });

        const typingId = showTyping();

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: conversationHistory })
            });

            removeTyping(typingId);

            if (!response.ok) {
                throw new Error('Erreur serveur');
            }

            const data = await response.json();

            if (data.content) {
                addMessage(data.content, 'assistant');
                conversationHistory.push({ role: 'assistant', content: data.content });
            } else {
                addMessage('Désolé, une erreur est survenue. Veuillez réessayer.', 'assistant');
            }

        } catch (error) {
            removeTyping(typingId);
            addMessage('Impossible de joindre l\'assistant. Vérifiez votre connexion ou contactez directement l\'administration.', 'assistant');
            console.error('Chatbot error:', error);
        }

        chatSend.disabled = false;
        if (chatInput) chatInput.focus();
    }

    chatSend.addEventListener('click', sendMessage);

    chatInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // ==================== MESSAGES UTILS ====================
    function addMessage(text, role) {
        const div = document.createElement('div');
        div.className = `chat-message ${role}`;

        const avatarHtml = role === 'assistant'
            ? `<div class="message-avatar"><i class="fas fa-graduation-cap"></i></div>`
            : '';

        div.innerHTML = `
            ${avatarHtml}
            <div class="message-content">${escapeHtml(text).replace(/\n/g, '<br>')}</div>
        `;

        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showTyping() {
        const id = Date.now();
        const div = document.createElement('div');
        div.className = 'chat-message assistant';
        div.id = `typing-${id}`;
        div.innerHTML = `
            <div class="message-avatar"><i class="fas fa-graduation-cap"></i></div>
            <div class="chat-typing">
                <span></span><span></span><span></span>
            </div>
        `;
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return id;
    }

    function removeTyping(id) {
        const el = document.getElementById(`typing-${id}`);
        if (el) el.remove();
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.appendChild(document.createTextNode(text));
        return div.innerHTML;
    }

    // ==================== SUGGESTIONS RAPIDES ====================
    const suggestions = document.querySelectorAll('.chat-suggestion');
    suggestions.forEach(function (btn) {
        btn.addEventListener('click', function () {
            chatInput.value = this.textContent;
            sendMessage();
        });
    });

});
