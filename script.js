const flowerCanvas = document.getElementById("sunflower");
const ctx = flowerCanvas.getContext("2d");

flowerCanvas.width = 300;
flowerCanvas.height = 300;

let angle = 0;

function drawSunflower(scale = 1) {
  ctx.clearRect(0, 0, flowerCanvas.width, flowerCanvas.height);

  for (let i = 0; i < 40; i++) {
    const a = i * 0.4 + angle;
    const r = 100 * scale;
    ctx.fillStyle = "#ffcc00";
    ctx.beginPath();
    ctx.arc(
      150 + Math.cos(a) * r,
      150 + Math.sin(a) * r,
      20 * scale,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  ctx.fillStyle = "#5a3";
  ctx.beginPath();
  ctx.arc(150, 150, 50 * scale, 0, Math.PI * 2);
  ctx.fill();
}

drawSunflower();

function entrar() {
  let scale = 1;
  const grow = setInterval(() => {
    scale += 0.05;
    angle += 0.2;
    drawSunflower(scale);
    if (scale > 1.5) {
      clearInterval(grow);
      document.getElementById("welcome").style.display = "none";
      document.getElementById("content").classList.remove("hidden");
    }
  }, 50);
}

const previewImg = document.getElementById("previewImg");

document.querySelectorAll(".feeling").forEach(el => {

  // 🖥️ PC - Hover
  el.addEventListener("mouseenter", () => {
    previewImg.src = el.dataset.img;
    previewImg.classList.add("show");
  });

  // 📱 MÓVIL - Touch
  el.addEventListener("touchstart", () => {
    previewImg.src = el.dataset.img;
    previewImg.classList.add("show");
  });

  // 🖱️ Click (fallback universal)
  el.addEventListener("click", () => {
    previewImg.src = el.dataset.img;
    previewImg.classList.add("show");
  });

});

