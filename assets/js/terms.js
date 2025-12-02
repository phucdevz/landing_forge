// Terms Page Specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll to sections if needed
    const hash = window.location.hash;
    if (hash) {
        const element = document.querySelector(hash);
        if (element) {
            setTimeout(() => {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }
    
    // Add print functionality if needed
    // You can add print button functionality here
});
