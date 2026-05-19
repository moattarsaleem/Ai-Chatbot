const chatBody = document.querySelector(".chat-body");
const messageInput = document.querySelector(".message-input");
const chatForm = document.querySelector(".chat-form");
const closeBtn = document.querySelector("#close-chatbot");

const createMessageElement = (content, className) => {
  const div = document.createElement("div");
  div.classList.add("message", className);
  div.innerHTML = content;
  return div;
};

const handleOutgoingMessage = (message) => {
  const messageContent = `<div class="message-text">${message}</div>`;
  const outgoingMessageElement = createMessageElement(messageContent, "user-message");
  chatBody.appendChild(outgoingMessageElement);
  messageInput.value = "";
  chatBody.scrollTop = chatBody.scrollHeight;
};

const handleBotResponse = () => {
  const thinkingContent = `
    <img src="images/chatbot.png" alt="ChatBot Icon" width="50" height="50" class="bot-avatar" />
    <div class="message-text">
      <div class="thinking-indicator">
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
      </div>
    </div>
  `;
  const botThinkingElement = createMessageElement(thinkingContent, "bot-message thinking");
  chatBody.appendChild(botThinkingElement);
  chatBody.scrollTop = chatBody.scrollHeight;
};

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const userMessage = messageInput.value.trim();
  if (userMessage) {
    handleOutgoingMessage(userMessage);
    handleBotResponse();
  }
});

messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    const userMessage = messageInput.value.trim();
    if (userMessage) {
      handleOutgoingMessage(userMessage);
      handleBotResponse();
    }
  }
});

closeBtn.addEventListener("click", () => {
  document.querySelector(".chatbot-popup").style.display = "none";
});
