const button = document.getElementById("loveButton");
const message = document.getElementById("loveMessage");
const music = document.getElementById("bgMusic");
const bg = document.getElementById("bgAnimation");

button.addEventListener("click", function () {

    // 🔥 Tombol keluar dari layout
    button.classList.add("hide");
    button.style.position = "absolute";

    // 🌙 Dark mode aktif
    document.body.classList.add("dark-mode");

    // 💌 Isi pesan
    message.innerHTML = "Happy Valentine love. maaf seharusnya aku ngasi di hari H bukan dihari ini, maafin jugaa kita selalu berantem terus padahal cuman masalah sepele. tapi percaya deh aku selalu sayang sama km sampe kapanpun itu..";

    message.style.minHeight = "24px";

    setTimeout(() => {
        message.classList.add("show");
    }, 50);

    // 🎵 Fade in music
    music.volume = 0;
    music.play();

    let volume = 0;
    const fade = setInterval(() => {
        if (volume < 1) {
            volume += 0.05;
            music.volume = volume;
        } else {
            clearInterval(fade);
        }
    }, 100);

    // 💖 Background Animation Start
    startBackgroundAnimation();
});


// ===============================
// 🌟 BACKGROUND ANIMATION
// ===============================
function startBackgroundAnimation() {
    function createParticle() {
        const particle = document.createElement("div");
        particle.classList.add("particle");

        const icons = ["💖", "✨", "💗", "🌸"];
        particle.innerHTML = icons[Math.floor(Math.random() * icons.length)];

        // 🔥 RANDOM POSISI HORIZONTAL
        particle.style.left = Math.random() * window.innerWidth + "px";

        // 🔥 RANDOM UKURAN DAN DURASI
        particle.style.fontSize = (Math.random() * 20 + 15) + "px";
        particle.style.animationDuration = (Math.random() * 4 + 3) + "s";

        // Tambahkan ke container
        document.getElementById("bgAnimation").appendChild(particle);

        // Hapus particle setelah selesai animasi
        setTimeout(() => {
            particle.remove();
        }, 7000);
    }

    // Tambahkan particle baru tiap 300ms
    setInterval(createParticle, 300);
}
