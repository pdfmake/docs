+++
title = "Links"
description = "Configure links in pdfmake 0.3 with examples, options and usage notes."
weight = 2120
alwaysopen = true
+++


To add external or internal links, use the following syntax:
```js
{ text: 'google', link: 'http://google.com' }
{ text: 'Go to page 2', linkToPage: 2 }
{ text: 'Go to Header', linkToDestination: 'header' },
{ text: 'Header content', id: 'header' },
```
Or link to local computer file:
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

## Properties

- `link` (`string`) - URL to external site
- `linkToPage` (`number`) - link to page number
- `linkToDestination` (`string`) - link to document destination

## Unicode hyperlinks

Since **0.3.16**, `link` normalizes internationalized domain names and Unicode URL paths into PDF-compatible ASCII URLs while preserving existing percent escapes. The displayed label is unchanged; Unicode labels still need a suitable font. A hyperlink annotation does not download the target as a document resource.

```js
var dd = {
  content: [{ text: 'Unicode URL', link: 'https://č.example.com/ΕΛΛΗΝΙΚΑ?search=字#😀' }]
};
```
