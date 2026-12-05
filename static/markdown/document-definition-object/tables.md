# Tables

Version: pdfmake 0.3.x
Language: en
Source: https://pdfmake.github.io/docs/0.3/document-definition-object/tables/

## Start with rows and a repeating header

Use a table when cells in different rows need to align. `body` is an array of row
arrays. Each row must have the same number of cells; cells can contain text or
other pdfmake nodes. `headerRows: 1` repeats the first row when the table continues
onto another page.



### Runnable example: 03 · Tables & repeating headers

**JavaScript**

```js
var rows = Array.from({ length: 65 }, (_, i) => [
  'Item ' + (i + 1), 'A row that can continue across pages', String(i + 1)
]);
var dd = {
  content: [
    { text: 'A longer table', fontSize: 24, bold: true, margin: [0, 0, 0, 16] },
    { layout: 'lightHorizontalLines', table: {
      headerRows: 1, widths: [70, '*', 40],
      body: [[{ text: 'Item', bold: true }, { text: 'Description', bold: true }, { text: 'Qty', bold: true }], ...rows]
    } }
  ]
};
```

**TypeScript**

```ts
import type { TDocumentDefinitions } from "pdfmake/interfaces";

var rows = Array.from({ length: 65 }, (_, i) => [
  'Item ' + (i + 1), 'A row that can continue across pages', String(i + 1)
]);
var dd: TDocumentDefinitions = {
  content: [
    { text: 'A longer table', fontSize: 24, bold: true, margin: [0, 0, 0, 16] },
    { layout: 'lightHorizontalLines', table: {
      headerRows: 1, widths: [70, '*', 40],
      body: [[{ text: 'Item', bold: true }, { text: 'Description', bold: true }, { text: 'Qty', bold: true }], ...rows]
    } }
  ]
};
```

[See the rendered PDF and edit this example](https://pdfmake.github.io/docs/0.3/playground/?example=tables)



## Choose widths

| Width | Meaning | Useful when |
| --- | --- | --- |
| A number, for example `80` | Fixed points | Codes, counts or a predictable label column |
| `'*'` | Share the remaining width | A description should fill the available space |
| `'auto'` | Measure the content | Short labels should use only the width they need |
| A percentage string | Percentage-based width | A proportional layout is required; test mixed widths carefully |

Borders, padding, page margins and other columns consume space too. Start with
fixed and star widths, then use `auto` where content-based sizing is intentional.
Avoid adding large fixed widths that exceed the content area.

## Table and cell fields

| Field | Where | Type / purpose |
| --- | --- | --- |
| `body` | `table` | Nonempty row arrays |
| `widths` | `table` | Width descriptors, one per column |
| `headerRows` | `table` | Number of leading rows repeated as headers |
| `dontBreakRows` | `table` | Keep an individual row from splitting across pages |
| `keepWithHeaderRows` | `table` | Number of following rows to keep with the header |
| `layout` | Node, beside `table` | Built-in layout name, registered custom name, or layout object |
| `tableAlignment` | Node, beside `table` | Whole-table horizontal alignment: `left`, `center`, `right`; since 0.3.13 |
| `colSpan`, `rowSpan` | Cell | Positive number of columns/rows covered; placeholders are still required |
| `verticalAlignment` | Cell | `'top'` (default), `'middle'` or `'bottom'` |
| `border` | Cell | Four booleans: left, top, right, bottom |
| `borderColor` | Cell | Four colors in the same order |
| `fillColor` | Cell | Background color or a supported pattern tuple |
| `fillOpacity` | Cell | Numeric background opacity |
| `overlayPattern`, `overlayOpacity` | Cell | Pattern tuple and numeric opacity painted over the contents |

Keeping a row together cannot make an oversized row fit on a page. Test long
descriptions and nested content with your actual page size and fonts.

## Align the whole table

**Since 0.3.13.** Put `tableAlignment` on the node beside `table`. Supported values are `left` (default), `center` and `right`. This positions the whole table within the available width; use `alignment` separately for the text inside cells.

**JavaScript**

```js
var docDefinition = {
  content: [{
    tableAlignment: 'center',
    alignment: 'left',
    table: {
      widths: ['auto', 'auto'],
      body: [['Item', 'Quantity'], ['Example', '2']]
    }
  }]
};
```

**TypeScript**

```ts
import type { TDocumentDefinitions } from "pdfmake/interfaces";

var docDefinition: TDocumentDefinitions = {
  content: [{
    tableAlignment: 'center',
    alignment: 'left',
    table: {
      widths: ['auto', 'auto'],
      body: [['Item', 'Quantity'], ['Example', '2']]
    }
  }]
};
```

The example centers the table while keeping its text left-aligned. Use `tableAlignment: 'right'` for a right-aligned table. Alignment is visible with a table narrower than its available width, for example with `auto` or fixed column widths. Tables filling or exceeding that width stay at the left position. Page margins and the containing column or table cell determine the available width.

## Merge cells without changing the row length

**JavaScript**

```js
var dd = {
  content: [{
    table: {
      widths: ['*', '*', '*'],
      body: [
        [{ text: 'A heading across three columns', colSpan: 3, bold: true }, {}, {}],
        [{ text: 'Two rows', rowSpan: 2 }, 'A', 'B'],
        [{}, 'C', 'D']
      ]
    }
  }]
};
```

**TypeScript**

```ts
import type { TDocumentDefinitions } from "pdfmake/interfaces";

var dd: TDocumentDefinitions = {
  content: [{
    table: {
      widths: ['*', '*', '*'],
      body: [
        [{ text: 'A heading across three columns', colSpan: 3, bold: true }, {}, {}],
        [{ text: 'Two rows', rowSpan: 2 }, 'A', 'B'],
        [{}, 'C', 'D']
      ]
    }
  }]
};
```

The empty objects occupy the cells covered by a span. Leaving them out produces
an inconsistent row. Do not use `undefined` as a placeholder. The
[spans playground example](/docs/0.3/playground/?example=spans) shows this definition.

## Use a built-in layout

`noBorders`, `headerLineOnly` and `lightHorizontalLines` are available by name.
Put `layout` beside `table`, not inside it:

**JavaScript**

```js
var dd = {
  content: [{
    layout: 'lightHorizontalLines',
    table: { headerRows: 1, widths: ['*', 'auto'], body: [['Item', 'Qty'], ['Notebook', 3]] }
  }]
};
```

**TypeScript**

```ts
import type { TDocumentDefinitions } from "pdfmake/interfaces";

var dd: TDocumentDefinitions = {
  content: [{
    layout: 'lightHorizontalLines',
    table: { headerRows: 1, widths: ['*', 'auto'], body: [['Item', 'Qty'], ['Notebook', 3]] }
  }]
};
```

## Register a custom layout

Register layouts before creating the document. In Node use your configured
`pdfmake` singleton; in the browser use `pdfMake`.

**JavaScript**

```js
pdfMake.addTableLayouts({
  compact: {
    hLineWidth: function (index, node) {
      return index === node.table.headerRows ? 1 : 0;
    },
    vLineWidth: function () { return 0; },
    hLineColor: function () { return '#b7cfc4'; },
    paddingLeft: function () { return 6; },
    paddingRight: function () { return 6; }
  }
});

var dd = {
  content: [{ layout: 'compact', table: { headerRows: 1, body: [['Item', 'Qty'], ['Notebook', 3]] } }]
};
```

**TypeScript**

```ts
import pdfMake from "pdfmake/build/pdfmake.js";
import type { TDocumentDefinitions } from "pdfmake/interfaces";

pdfMake.addTableLayouts({
  compact: {
    hLineWidth: function (index, node) {
      return index === node.table.headerRows ? 1 : 0;
    },
    vLineWidth: function () { return 0; },
    hLineColor: function () { return '#b7cfc4'; },
    paddingLeft: function () { return 6; },
    paddingRight: function () { return 6; }
  }
});

var dd: TDocumentDefinitions = {
  content: [{ layout: 'compact', table: { headerRows: 1, body: [['Item', 'Qty'], ['Notebook', 3]] } }]
};
```

The snippet assumes the browser engine and fonts are loaded. Defining a layout
variable alone does not register it. Prefer deterministic callbacks; avoid
mutating shared configuration during concurrent Node jobs.

## Diagnose malformed tables

Check `body` before changing borders or widths: it must contain row arrays with
consistent lengths. Check span placeholders next. In the local improvement branch,
diagnostics identify the offending definition path and expected number of cells.
See [errors and diagnostics](/docs/0.3/guides/errors/).

## Keep table rows together

Inside `table`, `dontBreakRows: true` keeps a row together when it fits, and `keepWithHeaderRows` keeps that many body rows with `headerRows`. A group that fits a fresh page moves there intact. Repeated headers reduce available body space. For oversized rows or groups, [unbreakable overflow](/docs/0.3/options/#unbreakable-overflow) controls supported relaxation or rejection; repeated headers must always fit together on one page.

## Spans and available width

In current **0.3.16** layouts, long text in a full-width `colSpan` wraps without unnecessarily widening `auto` columns mixed with `*` columns. With `dontBreakRows`, rows connected by `rowSpan` stay together when the group fits. Oversized groups follow the configured [unbreakable overflow behavior](/docs/0.3/options/#unbreakable-overflow).
