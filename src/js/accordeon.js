document.querySelectorAll('.feature-accordeon__toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.closest('.feature-accordeon__item');
        item.classList.toggle('open');
    });
});
