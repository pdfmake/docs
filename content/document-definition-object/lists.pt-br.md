+++
title = "Listas"
description = "Crie listas numeradas e com marcadores no pdfmake 0.3."
weight = 2040
alwaysopen = true
sourceDigest = "ef0cc0beabb0b1f6d97549d0aaa08376ffd7afd6d6befc05c3be85f746f05cc7"
+++

O pdfmake oferece suporte a listas numeradas e com marcadores:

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

## Alinhamento, separadores e paginação

Defina `alignment` no contêiner da lista para alinhar texto e marcadores juntos. Uma lista numerada aceita `separator` como sufixo de texto ou array prefixo/sufixo com dois elementos, incluindo espaços. Em **0.3.16**, marcadores acompanham itens centralizados ou alinhados à direita, ficam com seu texto nas quebras de página e preservam separadores com espaços.

```js
var dd = {
  content: [{ alignment: 'right', separator: ['Item ', '. '], ol: ['First item', 'Second item'] }]
};
```
