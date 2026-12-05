+++
title = "Listen"
description = "Erstelle nummerierte und Aufzählungslisten in pdfmake 0.3 und passe Farben und Aufzählungszeichen an."
weight = 2040
alwaysopen = true
sourceDigest = "ef0cc0beabb0b1f6d97549d0aaa08376ffd7afd6d6befc05c3be85f746f05cc7"
+++

pdfmake unterstützt sowohl nummerierte Listen als auch Aufzählungslisten:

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

## Ausrichtung, Trennzeichen und Seitenumbrüche

Setze `alignment` am Listencontainer, um Text und Marker gemeinsam auszurichten. Eine nummerierte Liste akzeptiert `separator` als Suffix-Zeichenfolge oder zweiteiliges Präfix-/Suffix-Array einschließlich Leerzeichen. In **0.3.16** folgen Marker zentrierten oder rechtsbündigen Einträgen, bleiben bei Seitenumbrüchen bei ihrem Text und erhalten Trennzeichen mit Leerzeichen.

```js
var dd = {
  content: [{ alignment: 'right', separator: ['Item ', '. '], ol: ['First item', 'Second item'] }]
};
```
