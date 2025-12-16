const filmy = [
    {
        id: 'pelisky',
        nazev: 'Pelíšky',
        plakat: {
            url: 'https://image.pmgstatic.com/cache/resized/w663/files/images/film/posters/165/059/165059101_56d52a.jpg',
            sirka: 663,
            vyska: 909,
        },
        ochutnavka: 'České drama z období 1968.',
        popis: 'A je tu zpět jedna z nejúspěšnějších českých filmových komedií ...',
        premiera: '2019-04-08',
    },
    {
        id: 'promlceno',
        nazev: 'Promlčeno',
        plakat: {
            url: 'https://image.pmgstatic.com/cache/resized/w420/files/images/film/posters/164/987/164987945_c36f6f.jpg',
            sirka: 420,
            vyska: 595,
        },
        ochutnavka: 'Český krimi thriller s Karlem Rodenem.',
        popis: 'Šokující živé vysílaní, které během chvíle změní životy ...',
        premiera: '2022-04-28',
    },
];

const seznamFilmu = document.querySelector('#seznam-filmu');

if (seznamFilmu) {
    seznamFilmu.innerHTML = '';

    let html = '';
    for (const film of filmy) {
        html += `
        <div class="col">
            <div class="card h-100">
                <img
                    src="${film.plakat.url}"
                    width="${film.plakat.sirka}"
                    height="${film.plakat.vyska}"
                    class="card-img-top"
                    alt="Plakát filmu ${film.nazev}"
                />
                <div class="card-body">
                    <h5 class="card-title">${film.nazev}</h5>
                    <p class="card-text">${film.ochutnavka}</p>
					<a href="film.html#${film.id}" class="btn btn-primary">
                        Přehrát
                    </a>
                </div>
            </div>
        </div>
        `;
    }

    seznamFilmu.innerHTML = html;
}
