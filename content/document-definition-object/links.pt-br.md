+++
title = "Links"
description = "Adicione links externos, internos e para arquivos locais nos documentos pdfmake 0.3."
weight = 2120
sourceDigest = "86ef61a83d275faac4a18586a1b6ceab55b49354d42743d0d1ae5c6fd432b17f"
+++

Para adicionar links externos ou internos, use a sintaxe a seguir:

```js
{ text: 'google', link: 'http://google.com' }
{ text: 'Go to page 2', linkToPage: 2 }
{ text: 'Go to Header', linkToDestination: 'header' },
{ text: 'Header content', id: 'header' },
```

Ou crie um link para um arquivo no computador local:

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

## Propriedades

- `link` (`string`) - URL de um site externo
- `linkToPage` (`number`) - link para um número de página
- `linkToDestination` (`string`) - link para um destino no documento

## Hiperlinks Unicode

Desde **0.3.16**, `link` normaliza domínios internacionalizados e caminhos URL Unicode para URLs ASCII compatíveis com PDF, preservando escapes percentuais existentes. O rótulo exibido não muda; rótulos Unicode ainda exigem uma fonte adequada. Uma anotação de link não baixa seu destino como recurso do documento.

```js
var dd = {
  content: [{ text: 'Unicode URL', link: 'https://č.example.com/ΕΛΛΗΝΙΚΑ?search=字#😀' }]
};
```
