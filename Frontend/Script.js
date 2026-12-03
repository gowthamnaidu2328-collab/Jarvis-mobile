const chat = document.getElementById('chat');
const msgInput = document.getElementById('msg');
const sendBtn = document.getElementById('send');

function addMessage(text, className) {
  const div = document.createElement('div');
  div.className = className;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function getJarvisReply(input) {
  const text = input.toLowerCase();
  if (text.includes('hello') || text.includes('hi')) {
    return "Greetings, sir. All core diagnostics on Galaxy M12 check out.";
  } else if (text.includes('time')) {
    return "Local device time: " + new Date().toLocaleTimeString() + ".";
  } else if (text.includes('status')) {
    return "AI Core and Network online. Hardware parameters nominal.";
  } else {
    return "Processing query: '" + input + "'.";
  }
}

function handleSend() {
  const text = msgInput.value.trim();
  if (!text) return;

  addMessage(text, 'user-msg');
  msgInput.value = '';
  msgInput.blur(); // Dismisses mobile keyboard automatically

  setTimeout(() => {
    addMessage(getJarvisReply(text), 'jarvis-msg');
  }, 400);
}

sendBtn.addEventListener('click', handleSend);
msgInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleSend();
});
