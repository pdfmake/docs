+++
title = "Liens"
description = "Ajoutez des liens vers des pages externes, des pages du document, des destinations ou des fichiers locaux."
weight = 2120
alwaysopen = true
sourceDigest = "86ef61a83d275faac4a18586a1b6ceab55b49354d42743d0d1ae5c6fd432b17f"
+++

Pour ajouter des liens externes ou internes, utilisez la syntaxe suivante :
```js
{ text: 'google', link: 'http://google.com' }
{ text: 'Go to page 2', linkToPage: 2 }
{ text: 'Go to Header', linkToDestination: 'header' },
{ text: 'Header content', id: 'header' },
```
Vous pouvez aussi créer un lien vers un fichier de l’ordinateur local :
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

## Propriétés

- `link` (`string`) - URL d’un site externe
- `linkToPage` (`number`) - lien vers un numéro de page
- `linkToDestination` (`string`) - lien vers une destination du document

## Hyperliens Unicode

Depuis **0.3.16**, `link` normalise les domaines internationalisés et chemins URL Unicode en URL ASCII compatibles avec le PDF, en préservant les encodages pour cent existants. Le libellé affiché ne change pas ; les libellés Unicode exigent une police adaptée. Une annotation de lien ne télécharge pas sa cible comme ressource du document.

```js
var dd = {
  content: [{ text: 'Unicode URL', link: 'https://č.example.com/ΕΛΛΗΝΙΚΑ?search=字#😀' }]
};
```
