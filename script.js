document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Change icon
            const isOpened = navLinks.classList.contains('active');
            menuToggle.innerHTML = isOpened ? '<span style="font-size: 1.5rem;">✕</span>' : '<span class="bar">☰</span>';
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if (menuToggle) menuToggle.innerHTML = '<span class="bar">☰</span>';
        });
    });
});
