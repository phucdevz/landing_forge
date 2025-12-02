// Components Loader
// This script loads header and footer components into pages

(function() {
    'use strict';

    // Get the base path based on current script location
    function getBasePath() {
        // Find the script tag that loaded this file
        const scripts = document.getElementsByTagName('script');
        let scriptSrc = '';
        for (let script of scripts) {
            if (script.src && script.src.includes('components.js')) {
                scriptSrc = script.src;
                break;
            }
        }
        
        if (!scriptSrc) {
            console.warn('Could not find components.js script tag');
            // Fallback: check if we're at root
            const path = window.location.pathname;
            if (path.endsWith('/index.html') || path.endsWith('index.html') || path === '/' || path === '') {
                return '';
            }
            return '../';
        }
        
        // Extract directory from script src
        try {
            const url = new URL(scriptSrc, window.location.href);
            let pathname = url.pathname;
            
            // Handle Windows file:// paths
            if (url.protocol === 'file:') {
                // file:///C:/Users/.../assets/js/components.js
                // Remove leading slashes
                pathname = pathname.replace(/^\/+/, '');
            }
            
            // Remove leading slash and split
            const pathParts = pathname.replace(/^\//, '').split('/').filter(p => p);
            
            // Find where 'assets' is in the path
            const assetsIndex = pathParts.indexOf('assets');
            
            if (assetsIndex === -1) {
                // Can't find assets, try to find 'js'
                const jsIndex = pathParts.indexOf('js');
                if (jsIndex > 0) {
                    // Count directories before 'js'
                    return '../'.repeat(jsIndex - 1);
                }
                // Last resort: check current page
                const currentPath = window.location.pathname;
                if (currentPath.endsWith('/index.html') || currentPath.endsWith('index.html') || currentPath === '/' || currentPath === '') {
                    return '';
                }
                return '../';
            }
            
            // Everything before 'assets' is the depth
            // For index.html: assets/js/components.js -> assetsIndex = 0 -> depth = 0 -> ''
            // For pages/shop/shop.html: pages/shop/../../assets/js/components.js 
            //   -> browser resolves to assets/js/components.js -> assetsIndex = 0
            //   But we need to check the actual HTML file location
            
            // Check the actual HTML file location to determine depth
            const currentPath = window.location.pathname;
            let htmlDepth = 0;
            
            if (url.protocol === 'file:') {
                // For file://, check the HTML file path
                const htmlPath = currentPath.replace(/^\/+/, '').split('/').filter(p => p && !p.endsWith('.html'));
                htmlDepth = htmlPath.length;
            } else {
                // For http://, check pathname
                const htmlPath = currentPath.replace(/^\//, '').split('/').filter(p => p && !p.endsWith('.html'));
                htmlDepth = htmlPath.length;
            }
            
            // If HTML is at root (index.html), depth is 0
            if (htmlDepth === 0) {
                return '';
            }
            
            // Otherwise, return relative path based on HTML location
            return '../'.repeat(htmlDepth);
            
        } catch (e) {
            console.error('Error parsing script URL:', e);
            // Fallback: check current page location
            const path = window.location.pathname;
            if (path.endsWith('/index.html') || path.endsWith('index.html') || path === '/' || path === '') {
                return '';
            }
            // Try to extract from pathname
            const pathParts = path.replace(/^\//, '').split('/').filter(p => p && !p.endsWith('.html'));
            return pathParts.length > 0 ? '../'.repeat(pathParts.length) : '';
        }
    }

    // Load component using XMLHttpRequest as fallback
    function loadComponentXHR(componentPath, callback) {
        return new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.open('GET', componentPath, true);
            xhr.onreadystatechange = function() {
                if (xhr.readyState === 4) {
                    if (xhr.status === 0 || xhr.status === 200) {
                        resolve(xhr.responseText);
                    } else {
                        reject(new Error(`HTTP ${xhr.status}: ${xhr.statusText}`));
                    }
                }
            };
            xhr.onerror = function() {
                reject(new Error('Network error'));
            };
            xhr.send();
        });
    }

    // Fix relative paths in loaded HTML
    function fixRelativePaths(element, basePath) {
        if (!element) return;

        // Fix anchor tags
        const links = element.querySelectorAll('a[href]');
        links.forEach(link => {
            const href = link.getAttribute('href');
            // Only fix relative paths (not starting with http://, https://, #, or /)
            if (href && !href.match(/^(https?:\/\/|#|\/|mailto:|tel:)/)) {
                // If href starts with pages/ or index.html, it's from root
                if (href.startsWith('pages/') || href.startsWith('index.html')) {
                    link.setAttribute('href', basePath + href);
                } 
                // If it's a relative path like ../, we need to adjust it
                else if (href.startsWith('../')) {
                    // Count how many ../ in the path
                    const depth = (href.match(/\.\.\//g) || []).length;
                    // Calculate new path based on basePath depth
                    const baseDepth = (basePath.match(/\.\.\//g) || []).length;
                    const newDepth = baseDepth + depth;
                    if (newDepth === 0) {
                        // We're at root, remove ../
                        link.setAttribute('href', href.replace(/^(\.\.\/)+/, ''));
                    } else if (newDepth < 0) {
                        // This shouldn't happen, but handle it
                        link.setAttribute('href', '../'.repeat(Math.abs(newDepth)) + href.replace(/^(\.\.\/)+/, ''));
                    } else {
                        // Keep relative path but adjust if needed
                        link.setAttribute('href', '../'.repeat(newDepth) + href.replace(/^(\.\.\/)+/, ''));
                    }
                }
                // Otherwise, it's a relative path from current location
                else if (basePath) {
                    link.setAttribute('href', basePath + href);
                }
            }
        });

        // Fix image sources
        const images = element.querySelectorAll('img[src]');
        images.forEach(img => {
            const src = img.getAttribute('src');
            if (src && !src.match(/^(https?:\/\/|data:|#|\/)/)) {
                if (!src.startsWith('../')) {
                    img.setAttribute('src', basePath + src);
                }
            }
        });
    }

    // Load component
    function loadComponent(componentName, targetSelector, callback) {
        const basePath = getBasePath();
        const componentPath = basePath + 'components/' + componentName + '.html';
        const target = document.querySelector(targetSelector);

        if (!target) {
            console.warn(`Target selector "${targetSelector}" not found for component "${componentName}"`);
            return;
        }

        console.log(`Loading ${componentName} from: ${componentPath} (basePath: "${basePath}")`);

        // Try fetch first, fallback to XHR if CORS blocks it
        const loadPromise = fetch(componentPath)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }
                return response.text();
            })
            .catch(error => {
                // If fetch fails (likely CORS), try XHR
                if (error.message.includes('fetch') || error.message.includes('CORS') || error.name === 'TypeError' || error.message.includes('Failed to fetch')) {
                    console.warn('Fetch failed, trying XMLHttpRequest...');
                    return loadComponentXHR(componentPath, callback);
                }
                throw error;
            });

        loadPromise
            .then(html => {
                // Create a temporary container to parse the HTML
                const temp = document.createElement('div');
                temp.innerHTML = html.trim();
                
                // Find the first element node (skip text nodes and comments)
                let component = null;
                for (let node of temp.childNodes) {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        component = node;
                        break;
                    }
                }

                if (component && component.querySelectorAll) {
                    // Fix relative paths
                    fixRelativePaths(component, basePath);
                    
                    // Replace target with component
                    target.replaceWith(component);
                    
                    console.log(`✓ ${componentName} loaded successfully`);
                    
                    // Execute callback if provided
                    if (callback && typeof callback === 'function') {
                        callback(component);
                    }
                } else {
                    console.warn(`Component "${componentName}" is empty or invalid`);
                    console.warn('HTML content:', html.substring(0, 200));
                }
            })
            .catch(error => {
                console.error(`Error loading component "${componentName}":`, error);
                console.error(`Attempted path: ${componentPath}`);
                console.error(`Base path: "${basePath}"`);
                console.error(`Current location: ${window.location.href}`);
                
                // Show helpful error message
                const isFileProtocol = window.location.protocol === 'file:';
                const errorMsg = isFileProtocol 
                    ? `CORS Error: Cannot load components from file:// protocol.<br>
                       <strong>Solution:</strong> Use a local web server:<br>
                       • Python: <code>python -m http.server 8000</code><br>
                       • Node.js: <code>npx http-server</code><br>
                       • VS Code: Install "Live Server" extension<br>
                       Then open: <code>http://localhost:8000</code>`
                    : error.message;
                
                target.innerHTML = `<div style="padding: 20px; background: #fee; border: 1px solid #fcc; color: #c00; margin: 10px; border-radius: 8px;">
                    <strong>Error loading ${componentName}:</strong><br>
                    ${errorMsg}<br>
                    <small style="display: block; margin-top: 10px; color: #666;">
                        Path: ${componentPath}<br>
                        Base path: "${basePath}"<br>
                        Protocol: ${window.location.protocol}
                    </small>
                </div>`;
            });
    }

    // Auto-load components when DOM is ready
    function initComponents() {
        // Load header if placeholder exists
        const headerPlaceholder = document.getElementById('header-placeholder');
        if (headerPlaceholder) {
            loadComponent('header', '#header-placeholder', function(header) {
                // Initialize header-specific functionality if needed
                // Trigger event for dark mode toggle setup
                setTimeout(function() {
                    const event = new CustomEvent('headerLoaded');
                    document.dispatchEvent(event);
                    // Also try to setup dark mode toggle directly
                    if (window.setupDarkModeToggle) {
                        window.setupDarkModeToggle();
                    }
                }, 100);
            });
        } else {
            console.warn('Header placeholder not found');
        }

        // Load footer if placeholder exists
        const footerPlaceholder = document.getElementById('footer-placeholder');
        if (footerPlaceholder) {
            loadComponent('footer', '#footer-placeholder', function(footer) {
                // Initialize footer-specific functionality if needed
            });
        } else {
            console.warn('Footer placeholder not found');
        }
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initComponents);
    } else {
        // DOM is already ready
        initComponents();
    }

    // Export for manual use if needed
    window.loadComponent = loadComponent;
    window.getBasePath = getBasePath;
})();
