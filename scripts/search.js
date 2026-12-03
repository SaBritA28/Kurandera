// ==========================================================================
// BUSCADOR EN VIVO - KURANDERA
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    let activeQuery = '';

    const filterProducts = query => {
        const cards = document.querySelectorAll('.product-card');

        cards.forEach(card => {
            const title = card.querySelector('.product-title')?.textContent.toLowerCase() || '';
            const price = card.querySelector('.product-price')?.textContent.toLowerCase() || '';
            card.style.display = title.includes(query) || price.includes(query) ? '' : 'none';
        });
    };

    const applySearch = query => {
        activeQuery = query.toLowerCase().trim();

        const banner = document.querySelector('.hero-section, .banner-section');
        if (banner) {
            banner.style.display = activeQuery ? 'none' : '';
        }

        filterProducts(activeQuery);
    };

    const submitSearch = () => {
        const input = document.getElementById('searchInput');
        if (!input) return;

        const query = input.value.trim();
        if (!query) {
            input.focus();
            return;
        }

        if (!document.querySelector('.product-card')) {
            window.location.href = `home.html?search=${encodeURIComponent(query)}`;
            return;
        }

        applySearch(query);
    };

    document.addEventListener('input', event => {
        if (event.target?.id === 'searchInput') {
            applySearch(event.target.value);
        }
    });

    document.addEventListener('click', event => {
        if (event.target instanceof Element && event.target.closest('.search-btn')) {
            submitSearch();
        }
    });

    document.addEventListener('keydown', event => {
        if (event.target?.id === 'searchInput' && event.key === 'Enter') {
            event.preventDefault();
            submitSearch();
        }
    });

    const initialQuery = new URLSearchParams(window.location.search).get('search') || '';

    if (initialQuery) {
        applySearch(initialQuery);

        const initializeSearchInput = () => {
            const input = document.getElementById('searchInput');
            if (!input) return false;

            input.value = initialQuery;
            return true;
        };

        if (!initializeSearchInput()) {
            const headerObserver = new MutationObserver(() => {
                if (initializeSearchInput()) {
                    headerObserver.disconnect();
                }
            });
            headerObserver.observe(document.body, { childList: true, subtree: true });
        }

        const productsContainer = document.getElementById('productosContainer');
        if (productsContainer) {
            const observer = new MutationObserver(() => {
                filterProducts(activeQuery);
                if (productsContainer.querySelector('.product-card')) {
                    observer.disconnect();
                }
            });
            observer.observe(productsContainer, { childList: true });
        }
    }
});
