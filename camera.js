const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const photoMsg = document.getElementById("photoMsg");

let stream = null;

// 🔥 ACTIVAR CÁMARA SOLO CON CLIC
function startCamera() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    photoMsg.innerText = "Tu navegador no soporta la cámara 😢";
    return;
  }

  navigator.mediaDevices.getUserMedia({
    video: { facingMode: "user" },
    audio: false
  })
  .then(s => {
    stream = s;
    video.srcObject = stream;
    video.play();
    photoMsg.innerText = "Perfecto… ahora sonríe 🌻";
  })
  .catch(err => {
    console.error(err);
    photoMsg.innerText = "Permite la cámara para continuar 💛";
  });
}

// 📸 TOMAR FOTO
function takePhoto() {
  if (!stream) {
    photoMsg.innerText = "Primero activa la cámara 📸";
    return;
  }

  const ctx = canvas.getContext("2d");

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  // Dibuja la foto
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  // ✨ MARCO EXTERIOR
  ctx.lineWidth = 25;
  ctx.strokeStyle = "#FFD84D";
  ctx.strokeRect(0, 0, canvas.width, canvas.height);

  // ✨ MARCO INTERIOR SUAVE
  ctx.lineWidth = 6;
  ctx.strokeStyle = "rgba(255,255,255,0.8)";
  ctx.strokeRect(15, 15, canvas.width - 30, canvas.height - 30);

  // 🌻 TEXTO INFERIOR
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.fillRect(0, canvas.height - 60, canvas.width, 60);

  ctx.fillStyle = "#fff";
  ctx.font = "20px Arial";
  ctx.textAlign = "center";
  ctx.fillText("Este momento es nuestro 🌻", canvas.width / 2, canvas.height - 22);

  photoMsg.innerText = "Listo… ya es un recuerdo 💛";
}
