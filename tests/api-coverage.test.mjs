import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { loadPages } from '../scripts/corpus.mjs';

test('every public Node and browser method has native types and a reference in all five languages', async () => {
  const require = createRequire(import.meta.url);
  const library = process.env.PDFMAKE_SOURCE;
  const node = library ? require(library) : require('pdfmake');
  const browser = library ? require(path.join(library, 'build/pdfmake.js')) : require('pdfmake/build/pdfmake.js');
  const methods = new Set();
  for (const api of [node, browser]) {
    for (let proto = Object.getPrototypeOf(api); proto && proto !== Object.prototype; proto = Object.getPrototypeOf(proto)) {
      for (const name of Object.getOwnPropertyNames(proto)) {
        if (name === 'constructor' || name.startsWith('_')) continue;
        if (typeof Object.getOwnPropertyDescriptor(proto, name)?.value === 'function') methods.add(name);
      }
    }
  }
  const references = (await loadPages()).filter(page => page.translationKey === 'guides/api-reference');
  assert.equal(references.length, 5);
  const declarations = await fs.readFile(new URL('../tooling/pdfmake-types/types/interfaces.d.ts', import.meta.url), 'utf8');
  for (const name of methods) {
    const signature = new RegExp(String.raw`\b${name}\s*\(`);
    assert.match(declarations, signature, `Missing native declaration: ${name}`);
    for (const page of references) assert.match(page.markdown, signature, `Missing public API reference in ${page.language}: ${name}`);
  }
  console.log(`Covered ${methods.size} public methods in native declarations and all five API reference locales`);
});
