+++
sourceDigest = "1ef2cf7954497fffc335ba259c0bba83d31a99826cb79798d805ec1418b322e3"
title = "SVG"
description = "Configura SVG en pdfmake 0.3 con ejemplos, opciones y notas de uso."
weight = 2110
alwaysopen = true
+++

Los SVG se parecen mucho a las [imágenes](/docs/0.3/es/document-definition-object/images/), salvo que actualmente no se pueden referenciar por archivo ni reutilizar desde un diccionario.

{{% alert theme="warning" %}}El nodo SVG requiere un valor SVG válido. Si el valor no es válido o está vacío, se produce un error.{{% /alert %}}

Para transformar SVG en un documento PDF se usa la biblioteca [`@pdfmake/svg-to-pdfkit`](https://github.com/pdfmake/svg-to-pdfkit).

El valor del nodo `svg` puede ser una cadena o un objeto `SVGElement` (disponible solo en el navegador).

{{% alert theme="warning" %}}La compatibilidad con objetos `SVGElement` requiere la versión **0.3.1** o posterior.{{% /alert %}}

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

## Recursos SVG y errores

Las versiones actuales usan el fork mantenido `@pdfmake/svg-to-pdfkit`. Desde **0.3.15**, las imágenes incrustadas en SVG que faltan o no son válidas rechazan la generación en vez de omitirse silenciosamente. Espera la promesa de salida y maneja su error; las políticas de recursos y archivos locales siguen aplicándose. Consulta [Diagnósticos](/docs/0.3/es/guides/errors/).
