import Swiper from '../../node_modules/swiper';
import { Navigation, Pagination, EffectCards } from '../../node_modules/swiper/modules';

const swiper = new Swiper('.slider', {
    modules: [Navigation, Pagination, EffectCards],
    effect: "cards",
    grabCursor: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        enabled: true,
        nextEl: '.slider__button-next',
        prevEl: '.slider__button-prev',
    },
    breakpoints: {
        0: {
            navigation: { enabled: false },
        },
        768: {
            navigation: { enabled: true },
        },
    },
});