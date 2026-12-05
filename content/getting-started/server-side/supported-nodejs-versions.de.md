+++
title = "Unterstützte Node.js-Versionen"
description = "Prüfe die Laufzeitanforderung des Pakets und die CI-Laufzeitmatrix für pdfmake 0.3."
weight = 11
sourceDigest = "939b25a1e70ed54de965ba8e2bfc3eb0e2b23578b63f1b1a5d7e414bca80be0d"
+++

## Laufzeitanforderung

Das Paket 0.3.16 gibt in `package.json` **Node.js >=20.19.0** als Mindestversion an. Die vorgeschlagene CI-Matrix umfasst Node.js 20, 22, 24 und 26 unter Linux, Windows und macOS. Diese Kompatibilitätstests sind unabhängig vom Sicherheits-Support der Node.js-Versionen.

Verwende in der Produktion eine Node.js-Version, die noch gewartet wird. Sieh im [offiziellen Veröffentlichungsplan von Node.js](https://github.com/nodejs/Release#release-schedule) nach, bevor du eine Laufzeit auswählst. Teste deine Schriften, Ressourcen und Dokumentlast mit genau der Version, die du bereitstellst.
