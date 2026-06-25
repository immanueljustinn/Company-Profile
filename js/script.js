document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle Logic
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // 2. Navbar Scroll Effect (Glassmorphism Highlight)
    const navbar = document.getElementById('navbar');

    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                navbar.classList.add('shadow-sm', 'border-slate-100');
                navbar.classList.remove('border-transparent');
            } else {
                navbar.classList.remove('shadow-sm', 'border-slate-100');
                navbar.classList.add('border-transparent');
            }
        });
    }
});