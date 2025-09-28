// JS
const sections = document.querySelectorAll('.page-section');
let currentIndex = 0;
let isScrolling = false;

const scrollType = 'linear'; 

// --- Функции анимации ---
function smoothScrollLinear(targetY, duration = 200) {
    const startY = window.scrollY;
    const diff = targetY - startY;
    const startTime = performance.now();

    function linear(t) { return t; }

    function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        window.scrollTo(0, startY + diff * linear(progress));

        if (progress < 1) requestAnimationFrame(step);
        else isScrolling = false;
    }

    requestAnimationFrame(step);
}

function smoothScrollEase(targetY, duration = 200) {
    const startY = window.scrollY;
    const diff = targetY - startY;
    const startTime = performance.now();

    function easeInOutCubic(t) {
        return t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);

        window.scrollTo(0, startY + diff * eased);

        if (progress < 1) requestAnimationFrame(step);
        else isScrolling = false;
    }

    requestAnimationFrame(step);
}

// --- Основная функция скролла ---
function scrollToSection(index) {
    if (index < 0 || index >= sections.length) return;
    isScrolling = true;
    const targetY = sections[index].offsetTop;

    if (scrollType === 'linear') smoothScrollLinear(targetY, 200);
    else smoothScrollEase(targetY, 300);
}

// --- Скролл колесом ---
window.addEventListener(
    "wheel",
    (e) => {
        e.preventDefault();
        if (isScrolling) return;
        if (Math.abs(e.deltaY) < 20) return;

        if (e.deltaY > 0 && currentIndex < sections.length - 1) currentIndex++;
        else if (e.deltaY < 0 && currentIndex > 0) currentIndex--;

        scrollToSection(currentIndex);
    },
    { passive: false }
);

// --- Скролл по кнопкам ---
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (!targetSection) return;

        // Обновляем currentIndex
        currentIndex = Array.from(sections).indexOf(targetSection);

        // Скроллим к секции
        if (scrollType === 'linear') smoothScrollLinear(targetSection.offsetTop, 200);
        else smoothScrollEase(targetSection.offsetTop, 300);
    });
});
