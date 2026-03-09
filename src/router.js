// Simple hash-based router
export function createRouter(routes) {
    const app = document.getElementById('app');

    function navigate(path) {
        window.location.hash = path;
    }

    function handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        const route = routes[hash] || routes['/'];

        if (route) {
            app.innerHTML = '';
            const page = route();
            if (typeof page === 'string') {
                app.innerHTML = page;
            } else {
                app.appendChild(page);
            }
            // Update active nav link
            document.querySelectorAll('.navbar__link').forEach(link => {
                link.classList.toggle('active', link.dataset.route === hash);
            });
            // Scroll to top
            window.scrollTo(0, 0);
        }
    }

    window.addEventListener('hashchange', handleRoute);
    window.addEventListener('DOMContentLoaded', handleRoute);

    // Initial load
    handleRoute();

    return { navigate };
}
