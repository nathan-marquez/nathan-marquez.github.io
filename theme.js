// Apply the theme before the page paints, then mount the switch in the nav.
(() => {
    const system = window.matchMedia?.('(prefers-color-scheme: dark)');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-switch';
    button.setAttribute('role', 'switch');
    button.setAttribute('aria-label', 'Dark mode');
    button.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
        </svg>
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>
        </svg>`;

    let preference;
    function applyTheme() {
        const theme = preference || (system?.matches ? 'dark' : 'light');
        document.documentElement.dataset.theme = theme;
        button.setAttribute('aria-checked', String(theme === 'dark'));
        button.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }

    function readPreference() {
        try {
            const saved = localStorage.getItem('theme');
            preference = saved === 'dark' || saved === 'light' ? saved : null;
        } catch {
            // Storage can be blocked. Keep the current page's selection.
        }
        applyTheme();
    }

    button.addEventListener('click', () => {
        preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme();
        try {
            localStorage.setItem('theme', preference);
        } catch {
            // Switching still works for this page.
        }
    });

    readPreference();
    system?.addEventListener('change', applyTheme);
    window.addEventListener('storage', event => {
        if (event.key === 'theme' || event.key === null) readPreference();
    });
    window.addEventListener('pageshow', event => {
        if (event.persisted) readPreference();
    });
    document.addEventListener('DOMContentLoaded', () => document.querySelector('nav').append(button));
})();
