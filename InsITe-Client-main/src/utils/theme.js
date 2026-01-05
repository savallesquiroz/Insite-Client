export const setTheme = (theme) => {
    const root = document.documentElement;

    if (theme === 'system') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark').matches;
        root.setAttribute('data-theme',  prefersDark ? 'dark' : 'light');
        root.classList.toggle('dark', prefersDark);
    } else {
        root.setAttribute('data-theme', theme);
        root.classList.toggle('dark', theme === 'dark');
    }

    localStorage.setItem('theme', theme);
};

export const getStoredTheme = () => localStorage.getItem('theme') || 'system';