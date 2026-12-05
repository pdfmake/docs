+++
title = "Stile und Formatierung"
description = "Formatiere Text mit benannten Stilen, Schriftvarianten, Ausrichtung, Farben und Vererbung in pdfmake 0.3."
weight = 2010
alwaysopen = true
sourceDigest = "440a51bfe14efd269d91b4b0069e3cc234e4b0e3e47c057ba79aeb4bb6e7573a"
+++

## Blöcke oder Inline-Text formatieren

Eine Zeichenfolge ist ein einfacher Absatz. Verwende einen Textknoten, um Eigenschaften hinzuzufügen. Mit einem `text`-Array kannst du Textsegmente **innerhalb desselben Absatzes** unterschiedlich formatieren; ein `content`-Array oder ein Stapel erzeugt getrennte Blöcke.

{{< example id="styles" >}}

## Benannte Stile wiederverwenden

```js
var dd = {
  defaultStyle: { fontSize: 11, lineHeight: 1.2 },
  styles: {
    heading: { fontSize: 24, bold: true },
    muted: { color: '#536771' },
    subheading: { extends: 'heading', fontSize: 16 }
  },
  content: [
    { text: 'A heading', style: 'heading' },
    { text: 'A muted heading', style: ['heading', 'muted'] },
    { text: 'An explicit override', style: 'heading', fontSize: 18 },
    { text: 'A subheading', style: 'subheading' }
  ]
};
```

`style` verweist auf Einträge in `styles`. Wenn mehrere Stile in einem Array dieselbe Eigenschaft definieren, hat der spätere Stil Vorrang. Explizite Eigenschaften des Knotens haben Vorrang vor seinen benannten Stilen. `defaultStyle` stellt dokumentweite Standardwerte bereit. Stile von Containern können an ihre Kindelemente vererbt werden; explizite Eigenschaften des Kindelements überschreiben sie.

Benannte Stile unterstützen `extends` seit **0.3.3**. Die Eigenschaft akzeptiert einen übergeordneten Namen oder ein Array mit Namen. Die eigenen Eigenschaften eines Stils haben Vorrang vor den übergeordneten; wenn mehrere übergeordnete Stile dieselbe Eigenschaft festlegen, hat der spätere Vorrang. Halte die Vererbung kurz und frei von Zyklen, damit das Ergebnis übersichtlich bleibt.

## Häufige Texteigenschaften

| Eigenschaft | Typ / Werte | Bedeutung |
| --- | --- | --- |
| `font` | Registrierter Familienname | Muss mit deiner Schriftzuordnung übereinstimmen |
| `fontSize` | Zahl, Punkte | Textgröße |
| `bold`, `italics` | Boolean, Standard `false` | Wählt die entsprechende Schriftvariante aus |
| `alignment` | `'left'`, `'center'`, `'right'`, `'justify'` | Absatzausrichtung |
| `lineHeight` | Zahl, Standard 1 | Zeilenhöhenmultiplikator |
| `color`, `background` | Farbname oder Hex-Zeichenfolge | Textfarbe und Texthintergrund |
| `characterSpacing` | Zahl, Punkte | Zusätzlicher Abstand zwischen Zeichen |
| `wordBreak` | `'normal'` (Standard), `'break-all'` | Verhalten beim Zeilenumbruch |
| `noWrap` | boolean | Automatische Umbrüche unterdrücken; ein explizites `\n` beginnt weiterhin eine neue Zeile. |
| `fontFeatures` | Array mit Zeichenfolgen | Schriftartspezifische typografische Merkmale |
| `style` | Zeichenfolge oder Array mit Zeichenfolgen | Anzuwendende benannte Stile |
| `markerColor` | Farbe | Farbe des Aufzählungszeichens |

Unterstützt werden benannte Farben und Hexwerte wie `'#08786b'`. Schriftmerkmale hängen von der ausgewählten Schriftart ab. Für `bold` oder `italics` muss die jeweilige Variante registriert sein; das Setzen einer Eigenschaft ersetzt keine fehlende Schriftdatei.

## Auszeichnungen

| Eigenschaft | Typ / Werte |
| --- | --- |
| `decoration` | `'underline'`, `'lineThrough'`, `'overline'` oder ein Array |
| `decorationStyle` | `'solid'`, `'dashed'`, `'dotted'`, `'double'`, `'wavy'` |
| `decorationColor` | Farbe |
| `decorationThickness` | Numerische Breite; seit 0.3.3 |

```js
var dd = {
  content: [{ text: 'A marked passage', decoration: 'underline', decorationStyle: 'wavy', decorationColor: '#08786b' }]
};
```

## Stile sind kein CSS

Verwende die dokumentierten Feldnamen von pdfmake. Es gibt weder CSS-Kaskade noch DOM-Selektor oder Browser-Boxmodell. Ränder werden in Punkten angegeben und folgen der Reihenfolge `[links, oben, rechts, unten]`. Um mehrere Blöcke gemeinsam zu formatieren, verwende einen [Stapel](/docs/0.3/de/document-definition-object/stack/). Informationen zur Registrierung von Schriftvarianten und Zeichenabdeckung findest du unter [Schriften](/docs/0.3/de/fonts/).

## lineHeightMode

Seit **0.3.16** steuert `lineHeightMode` eine ausdrücklich gesetzte `lineHeight`. Der Standard `fontHeight` multipliziert die natürliche Schrifthöhe mit `lineHeight`. Der Modus `css` verwendet `fontSize × lineHeight` und zentriert den Text vertikal im Zeilenrahmen. Ohne ausdrücklich gesetzte `lineHeight` gelten die natürlichen Schriftmetriken.

```js
var dd = {
  content: [
    { text: 'Natural font height', fontSize: 12, lineHeight: 1.6, lineHeightMode: 'fontHeight' },
    { text: 'CSS line box', fontSize: 12, lineHeight: 1.6, lineHeightMode: 'css' }
  ]
};
```

## Zeilenumbrüche und Unicode

Seit **0.3.16** folgt der normale Zeilenumbruch Unicode 18.0.0 (UAX #14), auch über Grenzen unterschiedlich formatierter Inline-Fragmente hinweg. `noWrap: true` unterdrückt automatische Umbrüche, erhält aber explizite Zeilenumbrüche. `wordBreak: 'break-all'` trennt an Unicode-Codepunktgrenzen und behandelt CRLF als einen expliziten Umbruch. Die Schrift muss die benötigten Zeichen weiterhin enthalten.

```js
var dd = {
  content: [
    { text: 'First line\nSecond line', noWrap: true },
    { columns: [{ width: 140, text: 'LongUnbrokenIdentifier0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ', wordBreak: 'break-all' }] }
  ]
};
```
