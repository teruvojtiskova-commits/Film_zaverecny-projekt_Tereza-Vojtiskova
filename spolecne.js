const menuTlacitko = document.querySelector('#menu-tlacitko');

if (menuTlacitko) {
    const menuPolozky = document.querySelector('#menu-polozky');
    const ikonka = menuTlacitko.querySelector('i');

    menuTlacitko.addEventListener('click', () => {
        const jeRozbalene = menuPolozky.classList.toggle('show');

        // Bonus – změna ikonky
        if (jeRozbalene) {
            ikonka.className = 'fas fa-xmark';
        } else {
            ikonka.className = 'fas fa-bars';
        }
    });
}

// PRO TEST NA PC JE POTŘEBA ZRUŠIT V HTML navbar-expand-lg