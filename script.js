
const chat = document.getElementById("chat");
const form = document.getElementById("chatForm");
const input = document.getElementById("userInput");

const replies = [
  "Onangni omiga yozopsanmi 😂",
  "Ha, gapiraver, eshitib turibman qutoq!",
  "buvingni omi jalab bla 🤣",
  "man sikuvchi  sashka ai man",
  "Kutinga qutog'im",
  "Og'zinga qachon olasan 😎",
  "Bo‘pti, keyingi savolni ber!",
  "E, zo‘r-ku bu! 😂",
  "Shoshma, hammasi joyida!",
  "Bugun kayfiyatlar qanday?",
  "Ha, tushundim deb o‘ylayman 😁",
  "Meni rosa ishlatyapsan-a!",
  "Yana bitta savolmi? Qani ketdik!",
  "Sashka hech qachon zerikmaydi!",
  "Tamom, endi navbatdagi gapingni kutaman!"
];

let replyIndex = 0;

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  const userMessage = document.createElement("div");
  userMessage.className = "message user";
  userMessage.textContent = message;
  chat.appendChild(userMessage);

  const aiMessage = document.createElement("div");
  aiMessage.className = "message ai";
  aiMessage.textContent = replies[replyIndex];
  chat.appendChild(aiMessage);

  replyIndex = (replyIndex + 1) % replies.length;

  input.value = "";
  chat.scrollTop = chat.scrollHeight;
});

