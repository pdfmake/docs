+++
title = "SVG"
description = "Configurez les SVG dans pdfmake 0.3 avec des exemples, des options et des notes d’utilisation."
weight = 2110
alwaysopen = true
sourceDigest = "1ef2cf7954497fffc335ba259c0bba83d31a99826cb79798d805ec1418b322e3"
+++

Les SVG ressemblent beaucoup aux [images](/docs/0.3/fr/document-definition-object/images/), mais il n’est actuellement pas possible de les référencer par fichier ni de les réutiliser depuis un dictionnaire.

{{% alert theme="warning" %}}Le nœud SVG exige une valeur SVG valide. Une valeur invalide ou vide provoque une erreur.{{% /alert %}}

La bibliothèque [`@pdfmake/svg-to-pdfkit`](https://github.com/pdfmake/svg-to-pdfkit) est utilisée pour convertir les SVG en documents PDF.

La valeur du nœud `svg` peut être une chaîne ou un objet `SVGElement` (disponible uniquement dans le navigateur).

{{% alert theme="warning" %}}La prise en charge de l’objet `SVGElement` nécessite la version **0.3.1** ou ultérieure.{{% /alert %}}

```js
var docDefinition = {
  content: [
    {
      // If no width/height/fit is used, then dimensions from the svg element is used.
      svg: '<svg width="300" height="200" viewBox="0 0 300 200">...</svg>'
    },
    {
      // if you specify width, svg will scale proportionally
      svg: '<svg width="300" height="200" viewBox="0 0 300 200">...</svg>',
      width: 150
    },
    {
      // if you specify height, svg will scale proportionally
      // Minimal pdfmake version: 0.3.2
      svg: '<svg width="300" height="200" viewBox="0 0 300 200">...</svg>',
      height: 100
    },
    {
      // if you specify both width and height - svg will be stretched
      svg: '<svg width="300" height="200" viewBox="0 0 300 200">...</svg>',
      width: 600,
      height: 400
    },
    {
      // you can also fit the svg inside a rectangle
      svg: '<svg width="300" height="200" viewBox="0 0 300 200">...</svg>',
      fit: [150, 100]
    },
    {
      // if no width/height is specified in SVG element, you must set width and height for node
      svg: '<svg>...</svg>',
      width: 300,
      height: 200
    },
  ]
};
```

## Ressources SVG et erreurs

Les versions actuelles utilisent le fork maintenu `@pdfmake/svg-to-pdfkit`. Depuis **0.3.15**, les images SVG intégrées invalides ou absentes font échouer la génération au lieu d’être omises silencieusement. Attendez la promesse de sortie et traitez son erreur ; les règles de ressources et de fichiers locaux restent applicables. Voir [Diagnostics](/docs/0.3/fr/guides/errors/).
