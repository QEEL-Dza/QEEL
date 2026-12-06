// ==========================================================
// 1. PS5 BOOT-UP LOADING SCREEN & PARTIKEL
// ==========================================================
window.addEventListener('load', () => {
    const bootScreen = document.getElementById('ps5-boot-screen');
    const statusText = document.getElementById('boot-status-text');

    setTimeout(() => { statusText.textContent = "Menghubungkan DualSense Controller..."; }, 700);
    setTimeout(() => { statusText.textContent = "Siap Dimainkan!"; }, 1400);
    setTimeout(() => { bootScreen.classList.add('fade-out'); }, 2100);
});

function initParticles(canvasId, count) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.6,
        dx: (Math.random() - 0.5) * 0.4,
        dy: -Math.random() * 0.45 - 0.15,
        color: Math.random() > 0.4 ? 'rgba(56, 189, 248, 0.65)' : 'rgba(251, 191, 36, 0.65)'
    }));

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
            p.x += p.dx;
            p.y += p.dy;
            if (p.y < 0) p.y = canvas.height;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
        });
        requestAnimationFrame(animate);
    }
    animate();
}
initParticles('boot-particles', 65);
initParticles('ambient-particles', 40);

// ==========================================================
// 2. FUNGSI BERPINDAH GAME HUB (SINGLE-SCREEN SWITCHER)
// ==========================================================
const tiles = document.querySelectorAll('.ps-tile');
const panels = document.querySelectorAll('.game-panel');
const bgLayer1 = document.getElementById('bg-layer-1');
const bgLayer2 = document.getElementById('bg-layer-2');
let useLayer1 = true;

function switchHub(targetId) {
    // 1. Sembunyikan semua panel, lalu tampilkan hanya panel yang dipilih
    panels.forEach(panel => panel.classList.remove('active'));
    const activePanel = document.getElementById(targetId);
    if (activePanel) activePanel.classList.add('active');

    // 2. Sorot ikon game (tile) yang sesuai & ganti wallpaper layar penuh
    tiles.forEach(tile => {
        tile.classList.remove('active');
        if (tile.getAttribute('data-target') === targetId) {
            tile.classList.add('active');
            const newBg = tile.getAttribute('data-bg');

            if (useLayer1) {
                bgLayer2.style.backgroundImage = `url('${newBg}')`;
                bgLayer2.classList.add('active');
                bgLayer1.classList.remove('active');
            } else {
                bgLayer1.style.backgroundImage = `url('${newBg}')`;
                bgLayer1.classList.add('active');
                bgLayer2.classList.remove('active');
            }
            useLayer1 = !useLayer1;
        }
    });
}

// ==========================================================
// 3. JAM REAL-TIME & DARK/LIGHT MODE
// ==========================================================
function updateClock() {
    const now = new Date();
    document.getElementById('ps5-clock').textContent = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}
setInterval(updateClock, 1000);
updateClock();

document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
});

// ==========================================================
// 4. MODAL POP-UP DETAIL KARYA (GTA VI PROJECTS)
// ==========================================================
function openProjectModal(title, desc, goal, tech) {
    document.getElementById('m-title').textContent = title;
    document.getElementById('m-desc').textContent = desc;
    document.getElementById('m-goal').textContent = goal;
    document.getElementById('m-tech').textContent = tech;
    document.getElementById('project-modal').style.display = 'flex';
}

function closeProjectModal() {
    document.getElementById('project-modal').style.display = 'none';
}

window.addEventListener('click', (e) => {
    const modal = document.getElementById('project-modal');
    if (e.target === modal) closeProjectModal();
});