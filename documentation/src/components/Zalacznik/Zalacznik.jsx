import React from 'react';

// Formaty, które można zwykle wyświetlić w przeglądarce
const formatyDoWyswietlenia = [
    'HTML',
    'HTM',
    'PDF',
    'TXT',
    'SVG',
    'PNG',
    'JPG',
    'JPEG',
    'GIF',
    'WEBP',
    'AVIF',
];

export default function Zalacznik({
    plik,
    nazwa,
    nazwaPliku,
    format,
    rozmiar,
    wyswietl,
    pobierz = true,
}) {
    // Rozpoznanie nazwy pliku na podstawie adresu URL
    const nazwaZAdresu = decodeURIComponent(
        plik.split(/[?#]/)[0].split('/').pop()
    );

    // Usunięcie skrótu zawartości dodawanego przez Webpack
    const oryginalnaNazwa =
        nazwaPliku ||
        nazwaZAdresu.replace(/\.[a-f0-9]{8}(?=\.[^.]+$)/i, '');

    // Automatyczne rozpoznanie formatu
    const formatPliku = (
        format ||
        oryginalnaNazwa.split('.').pop()
    ).toUpperCase();

    // Ustalenie, czy udostępnić łącze do wyświetlenia
    const czyWyswietlic =
        wyswietl ?? formatyDoWyswietlenia.includes(formatPliku);

    // Przygotowanie informacji o formacie i rozmiarze
    const opis = [
        formatPliku,
        rozmiar,
    ].filter(Boolean).join(', ');

    if (!czyWyswietlic && !pobierz) {
        return null;
    }

    return (
        <ul className="zalacznik">
            {czyWyswietlic && (
                <li>
                    <a href={plik}>
                        Wyświetl: {nazwa} ({opis})
                    </a>
                </li>
            )}

            {pobierz && (
                <li>
                    <a href={plik} download={oryginalnaNazwa}>
                        Pobierz: {nazwa} ({opis})
                    </a>
                </li>
            )}
        </ul>
    );
}