// Simple rule-based chatbot (client-side)
(function(){
  const toggleBtn = document.getElementById('chatbot-toggle');
  const closeBtn = document.getElementById('chatbot-close');
  const windowEl = document.getElementById('chatbot-window');
  const messagesEl = document.getElementById('chatbot-messages');
  const inputEl = document.getElementById('chatbot-input');
  const sendBtn = document.getElementById('chatbot-send');

  const scrollToBottom = () => { messagesEl.scrollTop = messagesEl.scrollHeight; };

  const addMessage = (text, who='bot') => {
    const div = document.createElement('div');
    div.className = 'chatbot-message ' + who;
    div.textContent = text;
    messagesEl.appendChild(div);
    scrollToBottom();
  };

  const botReply = (text) => {
    const t = text.toLowerCase();
    if(/hello|hi|hey/.test(t)){
      return "Hello! I'm the Bluebird assistant. Ask me about booking, prices, facilities, or contact details.";
    }
    if(/book|reservation|reserve/.test(t)){
      return "How to reserve a room (short steps):\n1) Scroll to the 'Our room' section.\n2) Click the blue 'Book' button under the room you want.\n3) Fill the reservation form: Name, Email, Country, Phone, Room Type, Bed, No of Room, Meal, Check-In and Check-Out.\n4) Click the green 'Submit' button to send your reservation.";
    }
    if(/open booking/.test(t) || /open booking form/.test(t) || /open the booking/.test(t)){
      // No automatic actions — provide clear step-by-step guidance instead
      return "Here's how to open the reservation form manually:\n1) Scroll to the 'Our room' section on this page.\n2) Click the blue 'Book' button under any room you like.\n3) A reservation form will appear — fill in your details (name, email, country, phone, room type, dates).\n4) Click the green 'Submit' button to send your reservation.\nIf you'd like, type 'help fill booking' and I'll give a step-by-step walkthrough for filling each field.";
    }
    if(/price|cost|rate/.test(t)){
      return "Room prices vary by type. Check the Rooms section or ask for a specific room type (e.g., 'price for deluxe').";
    }
    if(/facility|facilities|pool|spa|gym/.test(t)){
      return "We offer pool, spa, gym, and 24/7 restaurant services. Let me know if you want details on any of these.";
    }
    if(/contact|email|phone/.test(t)){
      return "You can contact us using the Contact section at the bottom of the page or email us at info@bluebird.example.";
    }
    if(/thank|thanks/.test(t)){
      return "You're welcome! Glad to help — anything else I can do for you?";
    }
    return "Sorry, I didn't understand that. Try: 'booking', 'price', 'facilities', or 'contact'.";
  };

  const handleSend = () => {
    const text = inputEl.value.trim();
    if(!text) return;
    addMessage(text, 'user');
    inputEl.value = '';
    // simulate bot typing
    setTimeout(() => {
      addMessage('...', 'bot');
      setTimeout(() => {
        // remove the typing indicator
        const last = messagesEl.querySelector('.chatbot-message.bot:last-child');
        if(last && last.textContent === '...') last.remove();
        addMessage(botReply(text), 'bot');
      }, 600);
    }, 300);
  };

  // Event bindings
  toggleBtn && toggleBtn.addEventListener('click', () => {
    if(windowEl.style.display === 'flex'){
      windowEl.style.display = 'none';
      windowEl.setAttribute('aria-hidden','true');
    } else {
      windowEl.style.display = 'flex';
      windowEl.setAttribute('aria-hidden','false');
      inputEl.focus();
    }
  });

  closeBtn && closeBtn.addEventListener('click', () => {
    windowEl.style.display = 'none';
    windowEl.setAttribute('aria-hidden','true');
  });

  sendBtn && sendBtn.addEventListener('click', handleSend);
  inputEl && inputEl.addEventListener('keydown', (e) => { if(e.key === 'Enter') handleSend(); });

  // Quick starter message
  document.addEventListener('DOMContentLoaded', () => {
    if(messagesEl && messagesEl.children.length === 0) {
      addMessage("Hi! I'm Bluebird's assistant. How can I help you today?", 'bot');
    }
  });
})();
