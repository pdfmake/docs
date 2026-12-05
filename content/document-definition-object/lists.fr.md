+++
title = "Listes"
description = "Créez des listes à puces ou numérotées et personnalisez la couleur du texte et des marqueurs."
weight = 2040
alwaysopen = true
sourceDigest = "ef0cc0beabb0b1f6d97549d0aaa08376ffd7afd6d6befc05c3be85f746f05cc7"
+++

pdfmake prend en charge les listes numérotées et à puces :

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

## Alignement, séparateurs et pagination

Définissez `alignment` sur le conteneur de liste pour aligner ensemble texte et marqueurs. Une liste numérotée accepte `separator` comme suffixe textuel ou tableau préfixe/suffixe à deux éléments, espaces compris. Dans **0.3.16**, les marqueurs suivent les éléments centrés ou alignés à droite, restent avec leur texte aux changements de page et préservent les séparateurs contenant des espaces.

```js
var dd = {
  content: [{ alignment: 'right', separator: ['Item ', '. '], ol: ['First item', 'Second item'] }]
};
```
