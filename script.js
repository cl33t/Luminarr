const THEME_KEY = 'luminarr_theme';
const THEMES = ['light', 'dark', 'morph'];
const CLASS_MAP = {
    light: '',
    dark: 'dark-theme',
    morph: 'morph-theme'
};

function setTheme(theme) {
    if (!THEMES.includes(theme)) theme = 'light';
    document.body.classList.remove('dark-theme', 'morph-theme');
    const cls = CLASS_MAP[theme];
    if (cls) document.body.classList.add(cls);
    document.querySelectorAll('.theme-segmented button').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === theme);
    });
    localStorage.setItem(THEME_KEY, theme);
}

document.querySelectorAll('.theme-segmented button').forEach(btn => {
    btn.addEventListener('click', () => setTheme(btn.dataset.theme));
});

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuOverlay = document.getElementById('menuOverlay');

function toggleMenu() {
    const isActive = mobileMenu?.classList.toggle('active');
    menuOverlay?.classList.toggle('active', Boolean(isActive));
    document.body.style.overflow = isActive ? 'hidden' : '';
    const icon = mobileMenuBtn?.querySelector('i');
    icon?.classList.toggle('fa-bars', !isActive);
    icon?.classList.toggle('fa-times', Boolean(isActive));
}

mobileMenuBtn?.addEventListener('click', toggleMenu);
menuOverlay?.addEventListener('click', toggleMenu);
mobileMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', toggleMenu);
});

function initGrain() {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    let frame = 0;
    function animate() {
        frame++;
        if (frame % 3 === 0 && canvas.width > 0 && canvas.height > 0) {
            const imageData = ctx.createImageData(canvas.width, canvas.height);
            const data = imageData.data;
            for (let i = 0; i < data.length; i += 4) {
                const v = Math.random() * 255;
                data[i] = v;
                data[i + 1] = v;
                data[i + 2] = v;
                data[i + 3] = 8;
            }
            ctx.putImageData(imageData, 0, 0);
        }
        requestAnimationFrame(animate);
    }
    animate();
}

document.addEventListener('DOMContentLoaded', () => {
    setTheme(localStorage.getItem(THEME_KEY) || 'light');
    initGrain();
});
