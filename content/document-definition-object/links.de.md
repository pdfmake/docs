+++
title = "Links"
description = "Lege mit Beispielen, Optionen und Anwendungshinweisen Links in pdfmake 0.3 fest."
weight = 2120
alwaysopen = true
sourceDigest = "86ef61a83d275faac4a18586a1b6ceab55b49354d42743d0d1ae5c6fd432b17f"
+++

Für externe oder interne Links verwendest du die folgende Syntax:
```js
{ text: 'google', link: 'http://google.com' }
{ text: 'Go to page 2', linkToPage: 2 }
{ text: 'Go to Header', linkToDestination: 'header' },
{ text: 'Header content', id: 'header' },
```
Oder du verlinkst eine lokale Datei auf dem Computer:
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

## Eigenschaften

- `link` (`string`) – URL zu einer externen Website
- `linkToPage` (`number`) – Link zu einer Seitennummer
- `linkToDestination` (`string`) – Link zu einem Dokumentziel

## Unicode-Hyperlinks

Seit **0.3.16** normalisiert `link` internationalisierte Domainnamen und Unicode-URL-Pfade zu PDF-kompatiblen ASCII-URLs und erhält vorhandene Prozentkodierungen. Die sichtbare Beschriftung bleibt unverändert; Unicode-Beschriftungen benötigen weiterhin eine passende Schrift. Eine Hyperlink-Annotation lädt das Ziel nicht als Dokumentressource herunter.

```js
var dd = {
  content: [{ text: 'Unicode URL', link: 'https://č.example.com/ΕΛΛΗΝΙΚΑ?search=字#😀' }]
};
```
