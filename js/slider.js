/* ==========================================
   PT ORION WISATA NUSANTARA
   slider.js
========================================== */

const heroSwiper = new Swiper(".heroSwiper", {

    loop: true,

    speed: 1200,

    effect: "fade",

    fadeEffect: {

        crossFade: true

    },

    autoplay: {

        delay: 5000,

        disableOnInteraction: false

    },

    pagination: {

        el: ".swiper-pagination",

        clickable: true

    },

    navigation: {

        nextEl: ".swiper-button-next",

        prevEl: ".swiper-button-prev"

    },

    keyboard: {

        enabled: true

    },

    grabCursor: true

});