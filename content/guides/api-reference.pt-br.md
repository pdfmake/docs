+++
title = "Visão geral da API"
description = "Consulte os métodos de configuração, as opções de renderização e as funções de saída das APIs Node.js e navegador do pdfmake 0.3."
weight = 2
sourceDigest = "444efb266262a3b8e8cd030b29e09b758dff7e4bb1ac308e75ff311b5a06aabd"
+++

## Configure uma vez, renderize várias vezes

Ambas as entradas expõem um singleton. Configure fontes, políticas e layouts na inicialização da aplicação. Não substitua a configuração compartilhada enquanto houver solicitações simultâneas em renderização.

| Método | Ambiente | Comportamento |
| --- | --- | --- |
| `addFonts(fonts)` | Ambos | Mescla famílias de fontes; uma família fornecida substitui o mapeamento anterior dessa família |
| `setFonts(fonts)` | Ambos | Substitui todo o mapa de fontes |
| `clearFonts()` | Ambos | Limpa as fontes registradas |
| `addTableLayouts(layouts)` | Ambos | Mescla funções de layout nomeadas |
| `setTableLayouts(layouts)` | Ambos | Substitui os layouts nomeados |
| `clearTableLayouts()` | Ambos | Limpa os layouts personalizados |
| `setProgressCallback(callback)` | Ambos | Recebe o progresso da renderização; não é um profiler de layout de páginas |
| `setUrlAccessPolicy(callback)` | Ambos, desde 0.3.6 | Permite URLs de recursos somente quando o callback retorna `true` de forma síncrona |
| `setLocalAccessPolicy(callback)` | Node, desde 0.3.8 | Permite recursos locais somente quando o callback retorna `true` de forma síncrona |
| `addVirtualFileSystem(vfs)` | Navegador | Adiciona dados de fontes/recursos em base64 ao sistema de arquivos virtual |
| `addFontContainer(container)` | Navegador | Registra um contêiner de fontes empacotado |
| `setUrlResourceCaching(enabled)` | Ambos, desde 0.3.14 | Configurar gravações no cache URL compartilhado; desativadas por padrão. Leituras compartilhadas continuam possíveis. |
| `clearUrlResourceCache()` | Ambos, desde 0.3.14 | Remover entre gerações entradas compartilhadas dos esquemas URL registrados atualmente. |
| `setUrlResourceConcurrency(concurrency)` | Ambos, desde 0.3.16 | Inteiro positivo como limite de downloads por documento; padrão `5`. |
| `registerUrlProtocol(protocol, handler?)` | Ambos, desde 0.3.16 | Registrar ou substituir um esquema URL; sem manipulador, usar Fetch. |
| `unregisterUrlProtocol(protocol)` | Ambos, desde 0.3.16 | Remover um manipulador de esquema e limpar seu cache compartilhado. |
| `validateDocument(input, options?)` | branch local, não publicado | Diagnósticos estáticos sem alterações; não executa callbacks nem acessa recursos. |

## Renderize

`createPdf(docDefinition, options?)` aceita objetos e retorna um invólucro de saída. Use [campos do documento](/docs/0.3/pt-br/document-definition-object/) no primeiro argumento e [opções de renderização](/docs/0.3/pt-br/options/) no segundo.

| Saída | Node | Navegador |
| --- | --- | --- |
| `getBuffer()`, `getBase64()`, `getDataUrl()`, `getStream()` | Sim | Sim |
| `write(filename)` | Sim | Não |
| `download(filename?)`, `open(window?)`, `print(window?)`, `getBlob()` | Não | Sim |

Todas as funções de saída retornam Promises. Trate sempre as rejeições. O invólucro retornado por `createPdf` não é uma Promise. Consulte [métodos do Node](/docs/0.3/pt-br/getting-started/server-side/methods/) e [métodos do navegador](/docs/0.3/pt-br/getting-started/client-side/methods/) para detalhes do ciclo de vida.
