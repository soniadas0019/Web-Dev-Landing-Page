document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Calculate offset to account for fixed header, if any
                const headerOffset = document.querySelector('.site-header')?.offsetHeight || 0;
                const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Optional: Add a simple scroll-to-top button for enhanced UX
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.textContent = 'Top';
    scrollToTopBtn.classList.add('scroll-to-top-btn');
    document.body.appendChild(scrollToTopBtn);

    // Apply styles for the scroll-to-top button directly for simplicity
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background-color: var(--accent-color);
        color: var(--light-text-color);
        border: none;
        border-radius: 50%;
        width: 5rem;
        height: 5rem;
        font-size: 1.6rem;
        cursor: pointer;
        box-shadow: 0 0.2rem 0.5rem rgba(0,0,0,0.2);
        display: none; /* Hidden by default */
        opacity: 0;
        transform: translateY(1rem); /* Start slightly off-screen */
        transition: opacity 0.3s ease, transform 0.3s ease;
        z-index: 1000;
    `;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) { // Show button after scrolling 300px
            scrollToTopBtn.style.display = 'block';
            // Use a small timeout to allow display:block to apply before transition
            setTimeout(() => {
                scrollToTopBtn.style.opacity = '1';
                scrollToTopBtn.style.transform = 'translateY(0)';
            }, 10);
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.transform = 'translateY(1rem)';
            // Hide button completely after transition ends
            setTimeout(() => scrollToTopBtn.style.display = 'none', 300);
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
