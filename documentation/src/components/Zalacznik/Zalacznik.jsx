import React from 'react';

export default function Zalacznik({
  plik,
  nazwa,
  nazwaPliku,
  format = 'HTML',
  rozmiar
}) {
  const opis = `${format}${rozmiar ? `, ${rozmiar}` : ''}`;

  return (
    <ul>
      <li>
        <a href={plik}>
          Wyświetl: {nazwa} ({opis})
        </a>
      </li>
      <li>
        <a href={plik} download={nazwaPliku || true}>
          Pobierz: {nazwa} ({opis})
        </a>
      </li>
    </ul>
  );
}