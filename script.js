// ===== 1. RESALTAR LINK ACTIVO =====
document.addEventListener("DOMContentLoaded", () => {
  const currentLocation = window.location.pathname.split("/").pop();
  const menuLinks = document.querySelectorAll(".nav ul li a");

  menuLinks.forEach(link => {
    if (link.getAttribute("href") === currentLocation) {
      menuLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    }
  });
});

// ===== 2. ANIMACIÓN ÍCONOS =====
const icons = document.querySelectorAll(".icon");

icons.forEach(icon => {
  icon.addEventListener("mouseenter", () => {
    icon.style.transform = "scale(1.2)";
    icon.style.transition = "transform 0.3s ease";
  });
  icon.addEventListener("mouseleave", () => {
    icon.style.transform = "scale(1)";
  });
});

// ===== 3. SCROLL SUAVE =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});


// Mostrar / ocultar el chat
const chatToggle = document.getElementById("chat-toggle");
const chatPopup = document.getElementById("chat-popup");
const closeChat = document.getElementById("close-chat");
const sendBtn = document.getElementById("send-btn");
const chatInput = document.getElementById("chat-input");
const chatBody = document.querySelector(".chat-body");

chatToggle.addEventListener("click", () => {
  chatPopup.style.display = "flex";
});

closeChat.addEventListener("click", () => {
  chatPopup.style.display = "none";
});

// Enviar mensaje
sendBtn.addEventListener("click", () => {
  const msg = chatInput.value.trim();
  if (msg !== "") {
    const userMsg = document.createElement("p");
    userMsg.innerHTML = `<strong>Tú:</strong> ${msg}`;
    chatBody.appendChild(userMsg);
    chatInput.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;

    // Respuesta automática
    setTimeout(() => {
      const botMsg = document.createElement("p");
      botMsg.innerHTML = `<strong>Mi Cuy:</strong> Gracias por tu mensaje ??. Te responderemos pronto.`;
      chatBody.appendChild(botMsg);
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 1000);
  }
});


