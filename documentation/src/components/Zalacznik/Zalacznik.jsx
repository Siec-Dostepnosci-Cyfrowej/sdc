import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function Zalacznik({
  plik,
  nazwa,
  format = 'HTML',
  rozmiar
}) {
  const url = useBaseUrl(plik);

  return (
    <ul>
      <li>
        <a href={url}>
          Wyświetl: {nazwa} ({format})
        </a>
      </li>
      <li>
        <a href={url} download>
          Pobierz: {nazwa} ({format}
          {rozmiar ? `, ${rozmiar}` : ''})
        </a>
      </li>
    </ul>
  );
}
