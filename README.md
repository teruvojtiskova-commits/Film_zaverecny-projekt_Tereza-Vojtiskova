# FilmBox

Závěrečný projekt kurzu JS 1.

1. HAMBURGER MENU
Na všech stránkách webu je horní navigace se třemi odkazy. Pro úsporu místa na malých zařízeních se mění na tlačítko s ikonkou hamburgeru. Zařiďte, aby klikání na tlačítko rozbalovalo a opět skrývalo položky menu.
    1. V souboru spolecne. js najděte pomocí document.querySelector prveksid menu-tlacitko.
    2. Přidejte mu posluchač události kliknutí.
    3. Přidejte prvku s id menu-polozky třídu show ve chvíli, kdy událost nastane.
    4. Rozšiřte kód tak, aby se třída show naopak odebrala, pokud ji prvek již měl.
    Bonus
    5. Změňte ikonku tlačítka na křížek, pokud je menu rozbalené a na hamburger, pokud je sbalené.
        HTML ikonky křížku: <i class="fas fa-xmark"></i>
        HTML ikonky hamburgeru: <i class="fas fa-bars"></i>

// PRO TEST NA PC JE POTŘEBA ZRUŠIT V HTML navbar-expand-lg

2. FILMY ZE SEZNAMU
Na stránce se seznamem filmů vypište karty se všemi filmy z pole filmy.
    1. Přejděte v prohlížeči na stránku se seznamem.
    2. Na konci souboru seznam.js pomocí document.querySelector vyhledejte prvek s id seznam-filmu.
    3. Vymažte tomuto prvku jeho vnitřní HTML, aby byl prázdný.
    4. Pomocí cyklu projděte všechny filmy z předpřipraveného pole a pro každý přidejte do prvku #seznam-filmu následující HTML doplněné o patřičné informace (název, ochutnávku, plakát).
    
3. KOMENTÁŘ K FILMU
Umožněte uživateli vyplněním formuláře přidat k filmu vlastní poznámku.
    1. V souboru film.js pomocí document.querySelector najděte prvek s id note-form
    2. Při pokusu o odeslání tohoto formuláře zamezte výchozí chování prohlížeče.
    3. Ověřte, že uživatel do textového pole, prvku s id message-input něco napsal. Pokud ne, přidejte prvku třídu is-invalid , která ho zvýrazní červeně.
    4. Pokud uživatel něco napsal, ověřte, že souhlasil s podmínkami, že zaškrtl políčko s id terms-checkbox . Pokud nezaškrtl, přidejte políčku třídu is-invalid
    5. Pokud uživatel splnil obě podmínky z kroků výše, nahraďte HTML obsah formuláře za odstavec <pclass="card-text"> ...< /p> s textem z textového pole.
    Bonus
    Pokud uživatel něco ve formuláři vynechal, pomozte mu zaměřením příslušného formulářového prvku 
    V místech, kde přidáváte třídu is-invalid , volejte také na formulářovém prvku metodu .focus().
Ta například u textového pole přenese kurzor pro psaní rovnou na správné místo, aby uživatel mohl začít psát z klávesnice.

