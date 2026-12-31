// ==========================================
// VANSH SONI - FUTURISTIC PORTFOLIO 2027
// PREMIUM GSAP ANIMATION SYSTEM
// CLEAN & OPTIMIZED JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. GSAP INITIALIZATION
    // ======================================

    const gsapReady = typeof gsap !== "undefined";

    const scrollTriggerReady =
        gsapReady && typeof ScrollTrigger !== "undefined";

    if (gsapReady && scrollTriggerReady) {
        gsap.registerPlugin(ScrollTrigger);
    }

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // ======================================
    // 2. PAGE LOAD ANIMATION
    // ======================================

    if (gsapReady && !reducedMotion) {

        const intro = gsap.timeline({
            defaults: {
                ease: "power3.out"
            }
        });

        intro.from(".navbar", {
            y: -80,
            opacity: 0,
            duration: 0.9
        });

        intro.from(".availability", {
            y: 25,
            opacity: 0,
            duration: 0.6
        }, "-=0.4");

        intro.from(".hero-small-title", {
            x: -40,
            opacity: 0,
            duration: 0.7
        }, "-=0.3");

        intro.from(".hero h1", {
            y: 70,
            opacity: 0,
            duration: 1
        }, "-=0.3");

        intro.from(".hero-role, .hero-description", {
            y: 30,
            opacity: 0,
            stagger: 0.2,
            duration: 0.7
        }, "-=0.5");

        intro.from(".hero-buttons a", {
            y: 25,
            opacity: 0,
            stagger: 0.15,
            duration: 0.6
        }, "-=0.4");

        intro.from(".profile-card", {
            scale: 0.85,
            opacity: 0,
            rotateY: 15,
            duration: 1
        }, "-=0.7");

        intro.from(".floating-card", {
            scale: 0,
            opacity: 0,
            stagger: 0.2,
            duration: 0.5
        }, "-=0.5");


        // ==================================
        // 3. BACKGROUND GLOW
        // ==================================

        gsap.to(".background-glow", {
            x: -80,
            y: 80,
            scale: 1.2,
            duration: 6,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });


        // ==================================
        // 4. FLOATING ICONS
        // ==================================

        gsap.utils.toArray(".floating-icon").forEach(
            (icon, index) => {

                gsap.to(icon, {
                    y: index % 2 === 0 ? -15 : 15,
                    rotation: index % 2 === 0 ? 8 : -8,
                    duration: 2 + index * 0.3,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut"
                });

            }
        );


        // ==================================
        // 5. PROFILE CARD FLOAT
        // ==================================

        gsap.to(".profile-card", {
            y: -12,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 1
        });

    }


    // ======================================
    // 6. SECTION HEADING REVEAL
    // ======================================

    if (gsapReady && scrollTriggerReady && !reducedMotion) {

        gsap.utils.toArray(".section-heading").forEach(
            heading => {

                gsap.from(heading, {
                    y: 50,
                    opacity: 0,
                    duration: 0.9,
                    ease: "power3.out",

                    scrollTrigger: {
                        trigger: heading,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }

                });

            }
        );

// ==================================
// 7. SKILL CARDS - VISIBILITY FIX
// ==================================

if (gsapReady && scrollTriggerReady) {

    gsap.fromTo(".skill-card",

        {
            y: 40,
            opacity: 0
        },

        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",

            scrollTrigger: {
                trigger: ".skills-container",
                start: "top 90%",
                once: true
            }

        }
    );

}


        // ==================================
        // 8. PROJECT CARDS
        // ==================================

        if (document.querySelector(".projects-container")) {

            gsap.from(".project-card", {

                y: 70,
                opacity: 0,
                rotateX: 8,
                duration: 0.9,
                stagger: 0.15,

                scrollTrigger: {
                    trigger: ".projects-container",
                    start: "top 85%"
                }

            });

        }


        // ==================================
// 9. SERVICE CARDS - VISIBILITY FIX
// ==================================

if (gsapReady && scrollTriggerReady) {

    gsap.fromTo(".service-card",

        {
            y: 40,
            opacity: 0
        },

        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",

            scrollTrigger: {
                trigger: ".services-container",
                start: "top 90%",
                once: true
            }

        }
    );

}


        // ==================================
        // 10. ABOUT SECTION
        // ==================================

        if (document.querySelector(".about-content")) {

            gsap.from(".about-content", {

                x: -40,
                opacity: 0,
                duration: 1,

                scrollTrigger: {
                    trigger: ".about-content",
                    start: "top 80%"
                }

            });

        }


        // ==================================
        // 11. CONTACT SECTION
        // ==================================

        if (document.querySelector(".contact-container")) {

            gsap.from(".contact-container", {

                y: 70,
                opacity: 0,
                scale: 0.97,
                duration: 1,

                scrollTrigger: {
                    trigger: ".contact-container",
                    start: "top 85%"
                }

            });

        }

    }


    // ======================================
    // 12. 3D PROJECT HOVER
    // ======================================

    if (gsapReady && !reducedMotion) {

        document.querySelectorAll(".project-card").forEach(card => {

            card.addEventListener("mousemove", event => {

                if (window.innerWidth < 768) return;

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateY =
                    (x - rect.width / 2) / 20;

                const rotateX =
                    (rect.height / 2 - y) / 20;

                gsap.to(card, {

                    rotateX: rotateX,
                    rotateY: rotateY,
                    duration: 0.3,
                    ease: "power2.out",
                    transformPerspective: 1000,
                    overwrite: "auto"

                });

            });


            card.addEventListener("mouseleave", () => {

                gsap.to(card, {

                    rotateX: 0,
                    rotateY: 0,
                    duration: 0.5,
                    ease: "power2.out",
                    overwrite: "auto"

                });

            });

        });

    }


    // ======================================
    // 13. MAGNETIC BUTTONS
    // ======================================

    if (gsapReady && !reducedMotion) {

        document.querySelectorAll(".primary-btn").forEach(button => {

            button.addEventListener("mousemove", event => {

                if (window.innerWidth < 768) return;

                const rect = button.getBoundingClientRect();

                const x =
                    event.clientX - rect.left - rect.width / 2;

                const y =
                    event.clientY - rect.top - rect.height / 2;

                gsap.to(button, {

                    x: x * 0.15,
                    y: y * 0.15,
                    duration: 0.3,
                    ease: "power2.out",
                    overwrite: "auto"

                });

            });


            button.addEventListener("mouseleave", () => {

                gsap.to(button, {

                    x: 0,
                    y: 0,
                    duration: 0.5,
                    ease: "power2.out",
                    overwrite: "auto"

                });

            });

        });

    }


    // ======================================
    // 14. NAVBAR SCROLL EFFECT
    // ======================================

    const navbar = document.querySelector(".navbar");

    function updateNavbar() {

        if (!navbar) return;

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    }

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    updateNavbar();


    // ======================================
    // 15. MOBILE NAVBAR
    // ======================================

    const menuToggle = document.getElementById("menuToggle");

    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        const menuIcon = menuToggle.querySelector("i");

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("show");

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

            if (menuIcon) {

                menuIcon.classList.toggle("fa-bars", !isOpen);

                menuIcon.classList.toggle("fa-xmark", isOpen);

            }

        });


        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("show");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                if (menuIcon) {

                    menuIcon.classList.remove("fa-xmark");

                    menuIcon.classList.add("fa-bars");

                }

            });

        });

    }


    // ======================================
    // 16. ACTIVE NAVIGATION
    // ======================================

    const allSections = document.querySelectorAll("section[id]");

    const navigationLinks = document.querySelectorAll(
        "#navLinks a"
    );

    function updateActiveNavigation() {

        let currentSection = "";

        allSections.forEach(section => {

            const sectionTop = section.offsetTop - 180;

            if (window.scrollY >= sectionTop) {

                currentSection = section.id;

            }

        });


        navigationLinks.forEach(link => {

            const href = link.getAttribute("href");

            link.classList.toggle(
                "active",
                href === "#" + currentSection
            );

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    updateActiveNavigation();


    // ======================================
    // 17. FOOTER COPYRIGHT YEAR
    // ======================================

    const footer = document.querySelector(".footer-bottom p");

    if (footer) {

        footer.textContent =
            `© ${new Date().getFullYear()} VANSH SONI. All Rights Reserved.`;

    }


    // ======================================
    // 18. CONTACT FORM SUCCESS MESSAGE
    // ======================================

    const urlParams = new URLSearchParams(window.location.search);

    if (urlParams.get("success") === "true") {

        const formMessage = document.getElementById("formMessage");

        if (formMessage) {

            formMessage.textContent =
                "Your message has been sent successfully!";

            formMessage.style.color = "#22c55e";

        }

        window.history.replaceState(
            {},
            document.title,
            window.location.pathname
        );

    }


    // ======================================
    // 19. REFRESH SCROLL TRIGGER
    // ======================================

    if (scrollTriggerReady) {

        window.addEventListener("load", () => {

            ScrollTrigger.refresh();

        });

    }


    // ======================================
    // 20. CONSOLE MESSAGE
    // ======================================

    console.log(
        "VANSH SONI PORTFOLIO - JAVASCRIPT LOADED SUCCESSFULLY"
    );

});