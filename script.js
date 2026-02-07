function goToPage(page) {
  window.location.href = page;
}

function openGift() {
  document.getElementById("giftText").innerText =
    "😂 Surprise! Your real gift is... MORE HOMEWORK! Just kidding 😜🎉";

  startBalloons();
  startConfetti();
}

/* 🎈 Balloons */
function startBalloons() {
  const container = document.getElementById("balloons");

  for (let i = 0; i < 20; i++) {
    let balloon = document.createElement("div");
    balloon.className = "balloon";
    balloon.innerText = "🎈";
    balloon.style.left = Math.random() * 100 + "vw";
    balloon.style.animationDuration = (4 + Math.random() * 3) + "s";
    container.appendChild(balloon);
  }
}

/* 🎊 Confetti */
function startConfetti() {
  for (let i = 0; i < 50; i++) {
    let confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor = randomColor();
    confetti.style.animationDuration = (2 + Math.random() * 2) + "s";
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 3000);
  }
}

function randomColor() {
  const colors = ["red", "yellow", "blue", "green", "pink", "orange"];
  return colors[Math.floor(Math.random() * colors.length)];
}

function showMessageScene() {
  document.getElementById("msg").innerText =
    "🎉 Wishing you a day full of love, smiles, and magical moments! 💖";

  document.getElementById("scene").classList.remove("hidden");

  startHeartRain(); // 💖 extra hearts animation
}


function startHeartRain() {
  for (let i = 0; i < 25; i++) {
    let heart = document.createElement("div");
    heart.className = "flying-heart";
    heart.innerText = randomHeart();
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 3) + "s";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
  }
}

function randomHeart() {
  const hearts = ["💖", "💗", "💘", "💝", "💕"];
  return hearts[Math.floor(Math.random() * hearts.length)];
}

function cutCake() {
  const area = document.getElementById("cakeArea");
  area.innerHTML = "🎂";

  const cake = area.firstChild;
  cake.classList.add("cake");

  startConfetti(); // celebration burst

  setTimeout(() => {
    area.innerHTML = "🍰🍰 Cake is cut! Time to eat! 😋🎉";
  }, 1200);
}


