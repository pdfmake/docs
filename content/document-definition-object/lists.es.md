+++
sourceDigest = "ef0cc0beabb0b1f6d97549d0aaa08376ffd7afd6d6befc05c3be85f746f05cc7"
title = "Listas"
description = "Configura listas en pdfmake 0.3 con ejemplos, opciones y notas de uso."
weight = 2040
alwaysopen = true
+++

pdfmake admite listas numeradas y con viñetas:

```js
var docDefinition = {
  content: [
    'Bulleted list example:',
    {
      // to treat a paragraph as a bulleted list, set an array of items under the ul key
      ul: [
        'Item 1',
        'Item 2',
        'Item 3',
        { text: 'Item 4', bold: true },
      ]
    },

    'Numbered list example:',
    {
      // for numbered lists set the ol key
      ol: [
        'Item 1',
        'Item 2',
        'Item 3'
      ]
    },

    'Colored unordered list:',
    {
      color: 'blue',
      ul: [
          'item 1',
          'item 2',
          'item 3'
      ]
    },

    'Colored unordered list with own marker color:',
    {
      color: 'blue',
      markerColor: 'red',
      ul: [
          'item 1',
          'item 2',
          { text: 'item 3 with custom marker color', markerColor: 'lime' } // Minimal pdfmake version: 0.3.2
      ]
    },

    'Colored ordered list',
    {
      color: 'blue',
      ol: [
          'item 1',
          'item 2',
          'item 3'
      ]
    },
    'Colored ordered list with own marker color:',
    {
      color: 'blue',
      markerColor: 'red',
      ol: [
          'item 1',
          'item 2',
          { text: 'item 3 with custom marker color', markerColor: 'lime' } // Minimal pdfmake version: 0.3.2
      ]
    },
  ]
};
```

## Alineación, separadores y paginación

Define `alignment` en el contenedor de la lista para alinear texto y marcadores juntos. Una lista numerada acepta `separator` como sufijo de texto o un array prefijo/sufijo de dos elementos, incluidos espacios. En **0.3.16**, los marcadores siguen a los elementos centrados o alineados a la derecha, permanecen con su texto en los saltos de página y conservan separadores con espacios.

```js
var dd = {
  content: [{ alignment: 'right', separator: ['Item ', '. '], ol: ['First item', 'Second item'] }]
};
```
