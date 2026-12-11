
import { supabase } from "./config.js";
const { data: sessionData } = await supabase.auth.getSession();
const currentUser = sessionData?.session?.user;
// Create or reuse conversation ID
let conversationId = sessionStorage.getItem(
  "pathpilot_conversation_id"
);

if (!conversationId) {
  conversationId = crypto.randomUUID();

  sessionStorage.setItem(
    "pathpilot_conversation_id",
    conversationId
  );
}

console.log("Conversation ID:", conversationId);
console.log("Logged-in user:", currentUser?.id);

if (!currentUser) {
  console.error("User is not logged in.");
  
}

// Chatbot HTML Elements
const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const chatMessages = document.querySelector("#chatMessages");
const chatSendButton = document.querySelector("#chatSendButton");

console.log("PathPilot Chatbot initialized!");

if (chatForm) {
  chatForm.addEventListener("submit",async (event) => {
    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;
    if (!currentUser) {
      console.error("Please log in first.");
      return;
    }

    // Create user message
    const messageElement = document.createElement("div");
    messageElement.className = "chat-message user-message";

    messageElement.innerHTML = `
      <div class="message-avatar">You</div>
      <div class="message-content">
        <strong>You</strong>
        <p></p>
      </div>
    `;

    // Safely display user message
    messageElement.querySelector("p").textContent = message;

    chatMessages.appendChild(messageElement);
    // Save user message to Supabase
const { data, error } = await supabase
  .from("chat_messages")
  .insert({
    user_id: currentUser.id,
    conversation_id: conversationId,
    role: "user",
    content: message
  })
  .select();

if (error) {
  console.error("Message save failed:", error.message);
} else {
  console.log("Message saved:", data);
}

    // Clear input
    chatInput.value = "";

    // Scroll to latest message
    chatMessages.scrollTop = chatMessages.scrollHeight;
  });
}


