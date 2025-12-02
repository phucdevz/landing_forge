// Dark Mode Toggle
// Handles dark mode switching with localStorage persistence
// Default is light mode

(function() {
    'use strict';

    const DARK_MODE_KEY = 'landing-forge-dark-mode';
    const DARK_CLASS = 'dark';

    // Initialize dark mode on page load (before DOM is ready to prevent flash)
    function initDarkMode() {
        // Check localStorage for saved preference
        const savedMode = localStorage.getItem(DARK_MODE_KEY);
        
        // Default to light mode if no preference saved
        if (savedMode === 'true') {
            document.documentElement.classList.add(DARK_CLASS);
        } else {
            document.documentElement.classList.remove(DARK_CLASS);
        }
    }

    // Enable dark mode
    function enableDarkMode() {
        document.documentElement.classList.add(DARK_CLASS);
        localStorage.setItem(DARK_MODE_KEY, 'true');
        updateToggleButton(true);
    }

    // Enable light mode
    function enableLightMode() {
        document.documentElement.classList.remove(DARK_CLASS);
        localStorage.setItem(DARK_MODE_KEY, 'false');
        updateToggleButton(false);
    }

    // Toggle between dark and light mode
    function toggleDarkMode() {
        const isDark = document.documentElement.classList.contains(DARK_CLASS);
        if (isDark) {
            enableLightMode();
        } else {
            enableDarkMode();
        }
    }

    // Update toggle button appearance
    function updateToggleButton(isDark) {
        const toggle = document.getElementById('dark-mode-toggle');
        if (!toggle) return;

        const lightIcon = toggle.querySelector('.dark-mode-icon-light');
        const darkIcon = toggle.querySelector('.dark-mode-icon-dark');

        if (isDark) {
            if (lightIcon) lightIcon.classList.add('hidden');
            if (darkIcon) darkIcon.classList.remove('hidden');
        } else {
            if (lightIcon) lightIcon.classList.remove('hidden');
            if (darkIcon) darkIcon.classList.add('hidden');
        }
    }

    // Setup toggle button event listener
    function setupToggleButton() {
        const toggle = document.getElementById('dark-mode-toggle');
        if (toggle) {
            // Check if already has listener
            if (toggle.hasAttribute('data-dark-mode-listener')) {
                // Just update the button state
                const isDark = document.documentElement.classList.contains(DARK_CLASS);
                updateToggleButton(isDark);
                return;
            }
            
            // Mark as having listener
            toggle.setAttribute('data-dark-mode-listener', 'true');
            
            // Add event listener
            toggle.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                toggleDarkMode();
            });
            
            // Update button state
            const isDark = document.documentElement.classList.contains(DARK_CLASS);
            updateToggleButton(isDark);
            
            console.log('Dark mode toggle button setup successfully');
        }
    }

    // Initialize dark mode immediately (before DOM ready to prevent flash)
    initDarkMode();

    // Setup toggle button when DOM is ready
    function init() {
        setupToggleButton();
        
        // Also try after delays in case header loads later
        setTimeout(setupToggleButton, 100);
        setTimeout(setupToggleButton, 300);
        setTimeout(setupToggleButton, 500);
        setTimeout(setupToggleButton, 1000);
        setTimeout(setupToggleButton, 2000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Watch for dynamically loaded headers with more aggressive checking
    const observer = new MutationObserver(function(mutations) {
        const toggle = document.getElementById('dark-mode-toggle');
        if (toggle && !toggle.hasAttribute('data-dark-mode-listener')) {
            console.log('Dark mode toggle button found, setting up...');
            setupToggleButton();
        }
    });

    // Start observing immediately
    if (document.body) {
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    } else {
        // Wait for body to exist
        const bodyObserver = new MutationObserver(function() {
            if (document.body) {
                observer.observe(document.body, {
                    childList: true,
                    subtree: true
                });
                bodyObserver.disconnect();
            }
        });
        bodyObserver.observe(document.documentElement, {
            childList: true
        });
    }

    // Also listen for custom event when header is loaded
    document.addEventListener('headerLoaded', function() {
        console.log('Header loaded event received');
        setTimeout(setupToggleButton, 50);
        setTimeout(setupToggleButton, 200);
    });
    
    // Fallback: try setup every second for first 5 seconds
    let attempts = 0;
    const maxAttempts = 5;
    const intervalId = setInterval(function() {
        attempts++;
        const toggle = document.getElementById('dark-mode-toggle');
        if (toggle && !toggle.hasAttribute('data-dark-mode-listener')) {
            console.log('Attempting to setup dark mode toggle (attempt ' + attempts + ')');
            setupToggleButton();
        }
        if (attempts >= maxAttempts) {
            clearInterval(intervalId);
        }
    }, 1000);

    // Export functions for external use
    window.toggleDarkMode = toggleDarkMode;
    window.enableDarkMode = enableDarkMode;
    window.enableLightMode = enableLightMode;
    window.setupDarkModeToggle = setupToggleButton;
})();
