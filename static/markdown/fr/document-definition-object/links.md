# Liens

Version: pdfmake 0.3.x
Language: fr
Source: https://pdfmake.github.io/docs/0.3/fr/document-definition-object/links/

Pour ajouter des liens externes ou internes, utilisez la syntaxe suivante :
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
Vous pouvez aussi créer un lien vers un fichier de l’ordinateur local :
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

## Propriétés

- `link` (`string`) - URL d’un site externe
- `linkToPage` (`number`) - lien vers un numéro de page
- `linkToDestination` (`string`) - lien vers une destination du document

## Hyperliens Unicode

Depuis **0.3.16**, `link` normalise les domaines internationalisés et chemins URL Unicode en URL ASCII compatibles avec le PDF, en préservant les encodages pour cent existants. Le libellé affiché ne change pas ; les libellés Unicode exigent une police adaptée. Une annotation de lien ne télécharge pas sa cible comme ressource du document.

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
