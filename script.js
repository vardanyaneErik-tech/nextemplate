const menuBtn = document.querySelector(".fa-bars");
const closeBtn = document.querySelector(".load1");
const keep = document.querySelector(".keep");

menuBtn.addEventListener("click", () => {
    keep.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    keep.classList.remove("active");
});

const header8 = document.querySelector('.header_8');
const rich1 = document.querySelector('.rich1');
const rich2 = document.querySelector('.rich2');

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            rich1.classList.add('animate-left');
            rich2.classList.add('animate-right');

            // կանգնեցնում ենք observer-ը, որ էլ չկրկնվի
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.3
});

observer.observe(header8);