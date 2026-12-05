+++
title = "API-Übersicht"
description = "Finde Konfigurationsmethoden, Rendering-Optionen und Ausgabemethoden der Node.js- und Browser-APIs von pdfmake 0.3."
weight = 2
sourceDigest = "444efb266262a3b8e8cd030b29e09b758dff7e4bb1ac308e75ff311b5a06aabd"
+++

## Einmal konfigurieren, oft rendern

Beide Einstiegspunkte stellen ein Singleton bereit. Konfiguriere Schriften, Richtlinien und Layouts beim Start der Anwendung. Ändere keine gemeinsam genutzte Konfiguration, während parallele Anfragen rendern.

| Methode | Laufzeit | Verhalten |
| --- | --- | --- |
| `addFonts(fonts)` | Beide | Schriftfamilien zusammenführen; eine angegebene Familie ersetzt die bisherige Zuordnung |
| `setFonts(fonts)` | Beide | Gesamte Schriftzuordnung ersetzen |
| `clearFonts()` | Beide | Registrierte Schriften entfernen |
| `addTableLayouts(layouts)` | Beide | Benannte Layoutfunktionen zusammenführen |
| `setTableLayouts(layouts)` | Beide | Benannte Layoutfunktionen ersetzen |
| `clearTableLayouts()` | Beide | Benutzerdefinierte Layouts entfernen |
| `setProgressCallback(callback)` | Beide | Rendering-Fortschritt empfangen; kein Profiler für das Seitenlayout |
| `setUrlAccessPolicy(callback)` | Beide, seit 0.3.6 | Ressourcen-URLs nur zulassen, wenn der Callback synchron `true` zurückgibt |
| `setLocalAccessPolicy(callback)` | Node.js, seit 0.3.8 | Lokale Ressourcen nur zulassen, wenn der Callback synchron `true` zurückgibt |
| `addVirtualFileSystem(vfs)` | Browser | Base64-Schrift- und Ressourcendaten zum virtuellen Dateisystem hinzufügen |
| `addFontContainer(container)` | Browser | Einen gebündelten Schriftcontainer registrieren |
| `setUrlResourceCaching(enabled)` | Beide, seit 0.3.14 | Gemeinsame URL-Cache-Schreibzugriffe konfigurieren; standardmäßig deaktiviert. Gemeinsame Lesezugriffe bleiben möglich. |
| `clearUrlResourceCache()` | Beide, seit 0.3.14 | Gemeinsame Einträge aktuell registrierter URL-Schemas zwischen Generierungen entfernen. |
| `setUrlResourceConcurrency(concurrency)` | Beide, seit 0.3.16 | Positive ganze Zahl als Downloadlimit pro Dokument; Standard `5`. |
| `registerUrlProtocol(protocol, handler?)` | Beide, seit 0.3.16 | URL-Schema registrieren oder ersetzen; ohne Handler wird Fetch verwendet. |
| `unregisterUrlProtocol(protocol)` | Beide, seit 0.3.16 | Schema-Handler entfernen und dessen gemeinsamen Cache leeren. |
| `validateDocument(input, options?)` | lokaler Zweig, unveröffentlicht | Statische Diagnose ohne Änderungen; führt keine Callbacks aus und greift nicht auf Ressourcen zu. |

## Rendern

`createPdf(docDefinition, options?)` akzeptiert Objekte und gibt einen Ausgabe-Wrapper zurück. Verwende [Dokumentfelder](/docs/0.3/de/document-definition-object/) im ersten Argument und [Rendering-Optionen](/docs/0.3/de/options/) im zweiten.

| Ausgabe | Node.js | Browser |
| --- | --- | --- |
| `getBuffer()`, `getBase64()`, `getDataUrl()`, `getStream()` | Ja | Ja |
| `write(filename)` | Ja | Nein |
| `download(filename?)`, `open(window?)`, `print(window?)`, `getBlob()` | Nein | Ja |

Alle Ausgabemethoden geben Promises zurück. Behandle abgelehnte Promises immer. Der `createPdf`-Wrapper selbst ist kein Promise. Details zum Lebenszyklus findest du unter [Node.js-Methoden](/docs/0.3/de/getting-started/server-side/methods/) und [Browsermethoden](/docs/0.3/de/getting-started/client-side/methods/).
