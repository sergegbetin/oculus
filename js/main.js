/**
 * ========================================
 * OCULUS BÉNIN - Main JavaScript
 * Version: 2.0 (Multipage)
 * ========================================
 */

document.addEventListener('DOMContentLoaded', function () {

    // ========== MOBILE MENU ==========
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function () {
            mobileMenu.classList.toggle('hidden');
            mobileMenuBtn.classList.toggle('active');

            // Animate hamburger to X
            const lines = mobileMenuBtn.querySelectorAll('.hamburger-line');
            if (mobileMenuBtn.classList.contains('active')) {
                lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                lines[1].style.opacity = '0';
                lines[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                lines[0].style.transform = '';
                lines[1].style.opacity = '1';
                lines[2].style.transform = '';
            }
        });

        // Close mobile menu when clicking a link
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.classList.remove('active');
                const lines = mobileMenuBtn.querySelectorAll('.hamburger-line');
                lines[0].style.transform = '';
                lines[1].style.opacity = '1';
                lines[2].style.transform = '';
            });
        });
    }

    // ========== NAVBAR SCROLL EFFECT ==========
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled', 'bg-oculus-black/95', 'backdrop-blur-xl', 'shadow-lg');
            } else {
                navbar.classList.remove('scrolled', 'bg-oculus-black/95', 'shadow-lg');
            }
        });
    }

    // ========== COUNTDOWN TIMER ==========
    const countdownDays = document.getElementById('countdown-days');
    const countdownHours = document.getElementById('countdown-hours');
    const countdownMinutes = document.getElementById('countdown-minutes');

    if (countdownDays && countdownHours && countdownMinutes) {
        // Target date: 31 December 2025, 20:00 (8 PM)
        const eventDate = new Date('2025-12-31T20:00:00').getTime();

        function updateCountdown() {
            const now = new Date().getTime();
            const distance = eventDate - now;

            if (distance > 0) {
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

                countdownDays.textContent = String(days).padStart(2, '0');
                countdownHours.textContent = String(hours).padStart(2, '0');
                countdownMinutes.textContent = String(minutes).padStart(2, '0');
            } else {
                countdownDays.textContent = '00';
                countdownHours.textContent = '00';
                countdownMinutes.textContent = '00';
            }
        }

        updateCountdown();
        setInterval(updateCountdown, 60000); // Update every minute
    }

    // ========== ARTIST FILTER (Artists Page) ==========
    const artistFilters = document.querySelectorAll('.artist-filter');
    const artistCards = document.querySelectorAll('.artist-card');

    if (artistFilters.length > 0 && artistCards.length > 0) {
        artistFilters.forEach(button => {
            button.addEventListener('click', () => {
                // Update active state
                artistFilters.forEach(btn => {
                    btn.classList.remove('active', 'bg-oculus-gold', 'text-oculus-black');
                    btn.classList.add('bg-white/5', 'border', 'border-white/10');
                });
                button.classList.add('active', 'bg-oculus-gold', 'text-oculus-black');
                button.classList.remove('bg-white/5', 'border', 'border-white/10');

                const filter = button.dataset.filter;

                artistCards.forEach(card => {
                    const genre = card.dataset.genre;
                    if (filter === 'all' || genre === filter) {
                        card.style.display = '';
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // ========== MEDIA FILTER (Media Page) ==========
    const mediaFilters = document.querySelectorAll('.media-filter');
    const mediaItems = document.querySelectorAll('.media-item');

    if (mediaFilters.length > 0 && mediaItems.length > 0) {
        // Set transition for smooth animations
        mediaItems.forEach(item => {
            item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        });

        // Initialize filter state
        const activeFilter = document.querySelector('.media-filter.active');
        if (activeFilter) {
            const filter = activeFilter.dataset.filter;
            mediaItems.forEach(item => {
                const type = item.dataset.type;
                if (filter === 'all' || type === filter) {
                    item.style.display = '';
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                } else {
                    item.style.display = 'none';
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                }
            });
        }

        mediaFilters.forEach(button => {
            button.addEventListener('click', () => {
                console.log('Filter clicked:', button.dataset.filter);
                // Update active state
                mediaFilters.forEach(btn => {
                    btn.classList.remove('active', 'bg-oculus-gold', 'text-oculus-black');
                    btn.classList.add('bg-white/5', 'border', 'border-white/10');
                });
                button.classList.add('active', 'bg-oculus-gold', 'text-oculus-black');
                button.classList.remove('bg-white/5', 'border', 'border-white/10');

                const filter = button.dataset.filter;

                mediaItems.forEach(item => {
                    const type = item.dataset.type;
                    console.log('Item type:', type, 'Filter:', filter);
                    if (filter === 'all' || type === filter) {
                        item.style.display = '';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.9)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // ========== SCROLL REVEAL ANIMATION ==========
    const revealElements = document.querySelectorAll('.reveal, .artist-card, [data-reveal]');

    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            revealObserver.observe(el);
        });
    }

    // ========== CONTACT FORM HANDLING ==========
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            // Show loading state
            submitBtn.innerHTML = `
                <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                <span>Envoi en cours...</span>
            `;
            submitBtn.disabled = true;

            // Simulate form submission
            setTimeout(() => {
                submitBtn.innerHTML = `
                    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Message envoyé !</span>
                `;
                submitBtn.classList.remove('bg-oculus-gold');
                submitBtn.classList.add('bg-green-500');

                // Reset form
                contactForm.reset();

                // Reset button after delay
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.classList.remove('bg-green-500');
                    submitBtn.classList.add('bg-oculus-gold');
                    submitBtn.disabled = false;
                }, 3000);
            }, 2000);
        });
    }

    // ========== NEWSLETTER FORM ==========
    const newsletterForms = document.querySelectorAll('form:not(#contact-form)');

    newsletterForms.forEach(form => {
        if (form.querySelector('input[type="email"]') && !form.id) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();

                const submitBtn = form.querySelector('button[type="submit"]');
                const emailInput = form.querySelector('input[type="email"]');
                const originalText = submitBtn.textContent;

                submitBtn.textContent = 'Inscription...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    submitBtn.textContent = '✓ Inscrit !';
                    emailInput.value = '';

                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                    }, 2000);
                }, 1500);
            });
        }
    });

    // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== STATS COUNTER ANIMATION ==========
    const statNumbers = document.querySelectorAll('.stat-number, .stat-counter');

    if (statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.dataset.target) || 0;
                    const suffix = entry.target.dataset.suffix || '';
                    let current = 0;
                    const increment = target / 50;
                    const duration = 2000;
                    const stepTime = duration / 50;

                    const counter = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            entry.target.textContent = target + suffix;
                            clearInterval(counter);
                        } else {
                            entry.target.textContent = Math.floor(current) + suffix;
                        }
                    }, stepTime);

                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(stat => statsObserver.observe(stat));
    }

    // ========== LAZY LOADING IMAGES ==========
    const lazyImages = document.querySelectorAll('img[data-src]');

    if (lazyImages.length > 0) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '100px'
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ========== IMAGE ERROR HANDLING ==========
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function () {
            // If image fails to load, show a placeholder
            this.style.background = 'linear-gradient(135deg, #1A1A1A 0%, #0A0A0A 100%)';
            this.style.display = 'flex';
            this.style.alignItems = 'center';
            this.style.justifyContent = 'center';
        });
    });

    // ========== CONSOLE EASTER EGG ==========
    console.log(`
    %c OCULUS BÉNIN %c L'Œil de la Culture Béninoise sur le Monde 

    🎵 Label Musical | 🎬 Production Audiovisuelle | 🎪 Événementiel
    
    Rejoignez-nous : contact@oculusbenin.com
    `,
        'background: #D4AF37; color: #0A0A0A; font-size: 20px; font-weight: bold; padding: 10px 20px; border-radius: 5px;',
        'color: #D4AF37; font-size: 12px; padding: 10px 0;'
    );

});

// ========== UTILITY FUNCTIONS ==========

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
