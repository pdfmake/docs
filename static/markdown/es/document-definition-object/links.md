# Enlaces

Version: pdfmake 0.3.x
Language: es
Source: https://pdfmake.github.io/docs/0.3/es/document-definition-object/links/

Para añadir enlaces externos o internos, usa esta sintaxis:
**JavaScript**

```js
var dd = { content: [
{ text: 'google', link: 'http://google.com' },
{ text: 'Go to page 2', linkToPage: 2 },
{ text: 'Go to Header', linkToDestination: 'header' },
{ text: 'Header content', id: 'header' },
] };
```

**TypeScript**

```ts
import type { TDocumentDefinitions } from "pdfmake/interfaces";

var dd: TDocumentDefinitions = { content: [
{ text: 'google', link: 'http://google.com' },
{ text: 'Go to page 2', linkToPage: 2 },
{ text: 'Go to Header', linkToDestination: 'header' },
{ text: 'Header content', id: 'header' },
] };
```
También puedes enlazar a un archivo del equipo local:
**JavaScript**

```js
var dd = {
	content: [
		{
		    text: 'link',
		    link: 'file:///c:/testFile.txt'
		}
	]
};
```

**TypeScript**

```ts
import type { TDocumentDefinitions } from "pdfmake/interfaces";

var dd: TDocumentDefinitions = {
	content: [
		{
		    text: 'link',
		    link: 'file:///c:/testFile.txt'
		}
	]
};
```

## Propiedades

- `link` (`string`): URL a un sitio externo
- `linkToPage` (`number`): enlace a un número de página
- `linkToDestination` (`string`): enlace a un destino del documento

## Hipervínculos Unicode

Desde **0.3.16**, `link` normaliza dominios internacionalizados y rutas URL Unicode en URL ASCII compatibles con PDF, conservando escapes porcentuales existentes. La etiqueta visible no cambia; las etiquetas Unicode siguen necesitando una fuente adecuada. Una anotación de vínculo no descarga su destino como recurso del documento.

**JavaScript**

```js
var dd = {
  content: [{ text: 'Unicode URL', link: 'https://č.example.com/ΕΛΛΗΝΙΚΑ?search=字#😀' }]
};
```

**TypeScript**

```ts
import type { TDocumentDefinitions } from "pdfmake/interfaces";

var dd: TDocumentDefinitions = {
  content: [{ text: 'Unicode URL', link: 'https://č.example.com/ΕΛΛΗΝΙΚΑ?search=字#😀' }]
};
```
