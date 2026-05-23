// Animación al hacer scroll
const reveals = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Cursor dinámico azul
const customCursor = document.querySelector('.custom-cursor');

if (customCursor) {
    document.addEventListener('mousemove', (event) => {
        customCursor.style.left = `${event.clientX}px`;
        customCursor.style.top = `${event.clientY}px`;
    });

    document.querySelectorAll('a, .cta-button, .menu a, .card').forEach(element => {
        element.addEventListener('mouseenter', () => {
            customCursor.classList.add('active');
        });
        element.addEventListener('mouseleave', () => {
            customCursor.classList.remove('active');
        });
    });
}

// Scroll suave menú
document.querySelectorAll(".menu a").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});