document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // Unobserve to animate only once
            }
        });
    }, observerOptions);

    // Select elements to animate
    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up');
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Member Slider Logic
    const track = document.getElementById('slider-track');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (track && prevBtn && nextBtn) {
        let currentIndex = 0;
        const cards = document.querySelectorAll('.member-card');
        const totalCards = cards.length;
        let autoScrollTimer;

        function updateSlider() {
            const containerWidth = track.parentElement.offsetWidth;
            const cardWidth = cards[0].offsetWidth;
            const gap = 40; 
            
            // Centering logic
            const centerOffset = (containerWidth / 2) - (cardWidth / 2);
            
            // Loop adjustment
            if (currentIndex >= totalCards) currentIndex = 0;
            if (currentIndex < 0) currentIndex = totalCards - 1;

            const moveX = currentIndex * (cardWidth + gap) - centerOffset;
            track.style.transform = `translateX(${-moveX}px)`;

            prevBtn.disabled = false; 
            nextBtn.disabled = false;
        }

        function startAutoScroll() {
            stopAutoScroll();
            autoScrollTimer = setInterval(() => {
                currentIndex++;
                updateSlider();
            }, 4000); // 4 seconds interval for "slow" feel
        }

        function stopAutoScroll() {
            if (autoScrollTimer) clearInterval(autoScrollTimer);
        }

        nextBtn.addEventListener('click', () => {
            currentIndex++;
            updateSlider();
            startAutoScroll(); // restart timer on click
        });

        prevBtn.addEventListener('click', () => {
            currentIndex--;
            updateSlider();
            startAutoScroll(); // restart timer on click
        });

        // Initialize and handle window resize
        window.addEventListener('resize', updateSlider);
        updateSlider();
        startAutoScroll();
    }

    // Smooth Scrolling for anchor links (fallback for browsers not supporting smooth scroll behavior in CSS)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
