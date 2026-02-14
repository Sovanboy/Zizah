const music = document.getElementById("music");

/* GANTI HALAMAN (SPA) */
function showPage(id) {
  document.querySelectorAll(".page").forEach(p => {
    p.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

/* HALAMAN 1 → 2 */
function toPage2() {
  const nameInput = document.getElementById("nameInput");
  const name = nameInput.value.trim() || "Kamu";

  document.getElementById("valentineText").innerText =
`sayangku ${name} 💖

aku tau hari valentine nggak selalu
dianggap hari yang penting oleh semua orang.
tapi buatku, nggak ada salahnya
merayakan perasaan yang tulus.

entah aku nanti menjadi orang
yang benar-benar memiliki kamu,
atau hanya menjadi tempat pulangmu
saat dunia terasa berat.

aku cuma bersyukur,
karena semesta mempertemukan kita,
masing-masing berjalan
di garis edarnya sendiri.

semoga lagu ini bisa menemani
senyum kecilmu hari ini 💕`;

  music.play(); // musik mulai & lanjut terus
  showPage("page2");
}

/* HALAMAN 2 → 3 */
function toPage3() {
  showPage("page3");
}

/* JAWABAN IYA */
function yesLove() {
  confetti();
  showPage("page4");
}

/* TOMBOL ENGGAK (PINDAH SETELAH DIKLIK) */
const noBtn = document.getElementById("noBtn");
noBtn.addEventListener("click", () => {
  const parent = document.querySelector(".buttons");

  const maxX = parent.clientWidth - noBtn.clientWidth;
  const maxY = parent.clientHeight - noBtn.clientHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

/* FLOATING HEART BACKGROUND */
const heartContainer = document.querySelector(".hearts");
setInterval(() => {
  const heart = document.createElement("span");
  heart.textContent = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 3 + Math.random() * 3 + "s";

  heartContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}, 300);

/* CONFETTI SAAT "IYA SAYANG" */
function confetti() {
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("span");
    heart.textContent = "💗";
    heart.style.position = "fixed";
    heart.style.left = "50%";
    heart.style.top = "50%";
    heart.style.fontSize = "22px";
    heart.style.pointerEvents = "none";

    document.body.appendChild(heart);

    const x = (Math.random() - 0.5) * 320;
    const y = (Math.random() - 0.5) * 320;

    heart.animate(
      [
        { transform: "translate(0,0)", opacity: 1 },
        { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
      ],
      { duration: 1500, easing: "ease-out" }
    );

    setTimeout(() => heart.remove(), 1500);
  }
}
