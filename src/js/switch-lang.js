const langToggle = document.querySelector('[data-lang-toggle]');
const icons = document.querySelectorAll('.lang-change__icon');
let translations = {};

function getNestedTranslation(obj, keyPath) {
    return keyPath.split('.').reduce((acc, key) => acc && acc[key] !== undefined ? acc[key] : null, obj);
}

function applyTextTranslations(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        const translated = getNestedTranslation(translations, key);
        if (translated) el.innerHTML = translated;
    });
}

function applyAttrTranslations(lang) {
    const elements = document.querySelectorAll('[data-i18n-attr-title], [data-i18n-attr-aria-label], [data-i18n-attr-alt], [data-i18n-attr-placeholder]');
    elements.forEach(el => {
        ['title', 'aria-label', 'alt', 'placeholder'].forEach(attrName => {
            const attrKey = `data-i18n-attr-${attrName}`;
            if (el.hasAttribute(attrKey)) {
                const key = el.getAttribute(attrKey);
                const translated = getNestedTranslation(translations, key);
                if (translated) el.setAttribute(attrName, translated);
            }
        });
    });
}

function applyTranslations(lang) {
    applyTextTranslations(lang);
    applyAttrTranslations(lang);
}

// Функция, которая обновляет и надписи на кнопке
function updateLangIcons(lang) {
    if (lang === 'ru') {
        icons[0].textContent = 'EN';  // видимая надпись — на какой язык переключиться
        icons[1].textContent = 'RU';
    } else {
        icons[0].textContent = 'EN';
        icons[1].textContent = 'RU';
    }

    // Сбрасываем активный класс
    icons.forEach(icon => icon.classList.remove('lang-change__icon--active'));
    // Делаем активным только тот, который отображается
    if (langToggle.checked) {
        icons[0].classList.add('lang-change__icon--active');
    } else {
        icons[1].classList.add('lang-change__icon--active');
    }
}

function setLanguage(lang) {
    fetch(`locales/${lang}-i18n.json`)
        .then(res => res.json())
        .then(data => {
            translations = data;
            applyTranslations(lang);
            updateLangIcons(lang);
            localStorage.setItem('language', lang);
            if (langToggle) langToggle.checked = lang === 'ru';
        })
        .catch(err => console.error('Ошибка загрузки переводов:', err));
}

langToggle?.addEventListener('change', () => {
    const lang = langToggle.checked ? 'ru' : 'en';
    setLanguage(lang);
});

window.addEventListener('DOMContentLoaded', () => {
    // Сначала проверяем сохранённый язык в localStorage
    const savedLang = localStorage.getItem('language') || 'ru'; // по умолчанию русский

    // Устанавливаем состояние чекбокса без анимации
    if (langToggle) langToggle.checked = savedLang === 'ru';

    // Обновляем иконки языков
    updateLangIcons(savedLang);

    // Загружаем переводы
    fetch(`locales/${savedLang}-i18n.json`)
        .then(res => res.json())
        .then(data => {
            translations = data;
            applyTranslations(savedLang);
        })
        .catch(err => console.error('Ошибка загрузки переводов:', err));
});