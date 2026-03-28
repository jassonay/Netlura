// Dark/Light Mode Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    const body = document.body;

    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    body.classList.add(currentTheme + '-mode');

    // Update button icon based on current theme
    updateThemeIcon(currentTheme);

    // Toggle theme on button click
    themeToggle.addEventListener('click', function() {
        const newTheme = body.classList.contains('light-mode') ? 'dark' : 'light';

        // Remove current theme class
        body.classList.remove('light-mode', 'dark-mode');

        // Add new theme class
        body.classList.add(newTheme + '-mode');

        // Save theme preference
        localStorage.setItem('theme', newTheme);

        // Update button icon
        updateThemeIcon(newTheme);

        // Update meta theme-color for mobile browsers
        updateMetaThemeColor(newTheme);
    });

    function updateThemeIcon(theme) {
        themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
        themeToggle.setAttribute('aria-label',
            theme === 'light' ? 'Alternar para modo escuro' : 'Alternar para modo claro'
        );
    }

    function updateMetaThemeColor(theme) {
        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', theme === 'light' ? '#1de268' : '#141414');
        }
    }

    // Optional: Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (!localStorage.getItem('theme')) {
            const newTheme = e.matches ? 'dark' : 'light';
            body.classList.remove('light-mode', 'dark-mode');
            body.classList.add(newTheme + '-mode');
            updateThemeIcon(newTheme);
            updateMetaThemeColor(newTheme);
        }
    });

    // Salvar perfil ativo no localStorage a partir da página de seleção (index.html)
    const profileLinks = document.querySelectorAll('.profiles nav a[data-profile-name][data-profile-image]');
    profileLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            const name = link.dataset.profileName || link.querySelector('figcaption')?.textContent?.trim();
            const image = link.dataset.profileImage || link.querySelector('img')?.src;

            if (name) {
                localStorage.setItem('perfilAtivoNome', name);
            }

            if (image) {
                localStorage.setItem('perfilAtivoImagem', image);
            }

            // Não precisa impedir o redirecionamento: a página de catálogo será carregada com os dados salvos
        });
    });
});