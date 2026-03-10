const navbar = document.getElementById('navbar');
const submitButton = document.getElementById('submit-btn');

window.addEventListener('scroll', () => {
    if (!navbar) {
        return;
    }
    navbar.classList.toggle('scrolled', window.scrollY > 60);
});

if (submitButton) {
    submitButton.addEventListener('click', () => {
        alert('¡Mensaje enviado! Nos ponemos en contacto pronto 🚀');
    });
}