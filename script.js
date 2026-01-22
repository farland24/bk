document.addEventListener('DOMContentLoaded', function() {

    // --- Animasi Elemen Saat Di-Scroll ---
    const observerOptions = {
        root: null, // mengamati viewport
        rootMargin: '0px',
        threshold: 0.1 // elemen muncul 10% maka trigger
    };

    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Hentikan pengamatan setelah animasi dimulai
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => {
        observer.observe(el);
    });


    // --- Tombol Kembali ke Atas ---
    const backToTopButton = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) { // Tampilkan tombol setelah scroll 300px
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });

    backToTopButton.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});