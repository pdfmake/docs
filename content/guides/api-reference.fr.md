+++
title = "API en bref"
description = "Retrouvez les méthodes de configuration, les options de rendu et les fonctions de sortie de l’API pdfmake 0.3 pour Node.js et le navigateur."
weight = 2
sourceDigest = "444efb266262a3b8e8cd030b29e09b758dff7e4bb1ac308e75ff311b5a06aabd"
+++

## Configurer une fois, générer plusieurs fois

Les deux points d’entrée exposent un singleton. Configurez les polices, les règles d’accès et les mises en page au démarrage de l’application. Ne remplacez pas la configuration partagée pendant le rendu de requêtes concurrentes.

| Méthode | Environnement | Comportement |
| --- | --- | --- |
| `addFonts(fonts)` | Les deux | Fusionne les familles de polices ; une famille fournie remplace le mappage précédent de cette famille |
| `setFonts(fonts)` | Les deux | Remplace l’ensemble de la table de polices |
| `clearFonts()` | Les deux | Efface les polices enregistrées |
| `addTableLayouts(layouts)` | Les deux | Fusionne les fonctions de mise en page nommées |
| `setTableLayouts(layouts)` | Les deux | Remplace les mises en page nommées |
| `clearTableLayouts()` | Les deux | Efface les mises en page personnalisées |
| `setProgressCallback(callback)` | Les deux | Reçoit la progression du rendu ; ce n’est pas un profileur de mise en page |
| `setUrlAccessPolicy(callback)` | Les deux, depuis 0.3.6 | Autorise les URL de ressources uniquement si la fonction renvoie `true` de façon synchrone |
| `setLocalAccessPolicy(callback)` | Node, depuis 0.3.8 | Autorise les ressources locales uniquement si la fonction renvoie `true` de façon synchrone |
| `addVirtualFileSystem(vfs)` | Navigateur | Ajoute des données de police ou de ressource encodées en base64 au système de fichiers virtuel |
| `addFontContainer(container)` | Navigateur | Enregistre un conteneur de polices empaqueté |
| `setUrlResourceCaching(enabled)` | Les deux, depuis 0.3.14 | Configurer les écritures du cache URL partagé ; désactivées par défaut. Les lectures partagées restent possibles. |
| `clearUrlResourceCache()` | Les deux, depuis 0.3.14 | Supprimer entre générations les entrées partagées des schémas URL actuellement enregistrés. |
| `setUrlResourceConcurrency(concurrency)` | Les deux, depuis 0.3.16 | Entier positif limitant les téléchargements par document ; valeur par défaut `5`. |
| `registerUrlProtocol(protocol, handler?)` | Les deux, depuis 0.3.16 | Enregistrer ou remplacer un schéma URL ; sans gestionnaire, utiliser Fetch. |
| `unregisterUrlProtocol(protocol)` | Les deux, depuis 0.3.16 | Supprimer un gestionnaire de schéma et vider son cache partagé. |
| `validateDocument(input, options?)` | branche locale, non publié | Diagnostics statiques sans modification ; aucun callback exécuté ni accès aux ressources. |

## Générer

`createPdf(docDefinition, options?)` accepte des objets et renvoie un conteneur de sortie. Utilisez les [champs de document](/docs/0.3/fr/document-definition-object/) dans le premier argument et les [options de rendu](/docs/0.3/fr/options/) dans le second.

| Sortie | Node | Navigateur |
| --- | --- | --- |
| `getBuffer()`, `getBase64()`, `getDataUrl()`, `getStream()` | Oui | Oui |
| `write(filename)` | Oui | Non |
| `download(filename?)`, `open(window?)`, `print(window?)`, `getBlob()` | Non | Oui |

Toutes les fonctions de sortie renvoient des Promises. Gérez toujours leur rejet. Le conteneur renvoyé par `createPdf` n’est pas une Promise. Consultez les détails du cycle de vie pour les [méthodes Node](/docs/0.3/fr/getting-started/server-side/methods/) et les [méthodes navigateur](/docs/0.3/fr/getting-started/client-side/methods/).
