// Load idle animation
let avatar = lottie.loadAnimation({
  container: document.getElementById("avatar"),
  renderer: "svg",
  loop: true,
  autoplay: true,
  path: "avatar-idle.json"
});

function showTalking() {
  avatar.destroy();
  avatar = lottie.loadAnimation({
    container: document.getElementById("avatar"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: "avatar-talk.json"
  });
}

function showIdle() {
  avatar.destroy();
  avatar = lottie.loadAnimation({
    container: document.getElementById("avatar"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: "avatar-idle.json"
  });
}

async function sendMessage() {
  const input = document.getElementById("userInput");
  const chatBox = document.getElementById("chatBox");
  const message = input.value.trim();

  if (!message) return;

  // User message
  chatBox.innerHTML += `<div class="user">${message}</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;
  input.value = "";

  showTalking();

  try {
    // Call backend
    const response = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    chatBox.innerHTML += `<div class="bot">${data.reply}</div>`;
  } catch (error) {
    chatBox.innerHTML += `<div class="bot">⚠️ Unable to connect to backend.</div>`;
  }

  chatBox.scrollTop = chatBox.scrollHeight;
  showIdle();
}
