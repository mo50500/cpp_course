document.addEventListener('DOMContentLoaded', () => {
    // Function to check if element is in viewport
    const isInViewport = (element) => {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.9 &&
            rect.bottom >= 0
        );
    };

    // Function to handle scroll events
    const handleScroll = () => {
        const elements = document.querySelectorAll('h1, h2, h3, h4, h5, h6, p.text');
        elements.forEach(element => {
            if (isInViewport(element)) {
                element.classList.add('animate-in');
            }
        });
    };

    // Initial check on page load
    handleScroll();

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Add animation to elements that are already in view on page load
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    // Observe all text elements
    document.querySelectorAll('h1, h2, h3, h4, h5, h6, p.text').forEach(el => {
        observer.observe(el);
    });
});
