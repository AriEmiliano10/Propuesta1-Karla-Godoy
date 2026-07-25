/**
 * Main JS - Karla Godoy
 * Interacciones premium con GSAP
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 1b. Menu Toggle (Hamburguesa de Lujo)
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.classList.toggle('no-scroll'); // Evitar que el fondo ruede
        });

        // Cerrar menú al hacer clic en un enlace
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });
    }

    // 2. GSAP Animations - Hero
    // Asegurarse de que GSAP esté cargado antes de ejecutar
    if (typeof gsap !== 'undefined') {
        const tl = gsap.timeline();

        tl.from('.editorial-title', {
            duration: 1.5,
            y: 50,
            opacity: 0,
            ease: 'power4.out',
            delay: 0.5
        })
        .from('.hero-subtitle', {
            duration: 1.2,
            y: 30,
            opacity: 0,
            ease: 'power3.out'
        }, '-=1')
        .from('.hero-image-raw', {
            duration: 2,
            scale: 1.1,
            opacity: 0,
            ease: 'expo.out'
        }, '-=1.2')
        .from('.hero-indicators .indicator-item', {
            duration: 1,
            y: 20,
            opacity: 0,
            stagger: 0.2,
            ease: 'power2.out'
        }, '-=0.8');

        // 3. Scroll Trigger para secciones (Solución al "vacio" por ScrollTrigger)
        // Registramos ScrollTrigger de forma segura
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }

        gsap.utils.toArray('section').forEach(section => {
            const reveals = section.querySelectorAll('.reveal');
            if (reveals.length > 0) {
                // Removemos la manipulación de opacidad estática al principio
                gsap.set(reveals, { opacity: 0, y: 40 });
                
                gsap.to(reveals, {
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    },
                    y: 0,
                    opacity: 1,
                    duration: 1.0,
                    stagger: 0.15,
                    ease: 'power3.out'
                });
            }
        });
    }

    // smooth scroll básico
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});
