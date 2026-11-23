# Partner — Análise Crítica da Diretoria

Sistema para preparar, conduzir e registrar a análise crítica da direção (ABNT NBR ISO 9001:2015, item 9.3): indicadores com semáforo, calendário de reuniões, entradas e saídas, plano de ação 5W2H e ata com assinatura eletrônica.

**Abrir o app:** https://eguilherme88-wq.github.io/analise-critica/

## Instalar como aplicativo

No app, use **Instalar app** no menu lateral (no celular, o ícone de instalar na barra superior). Se o navegador não mostrar a janela de instalação, o próprio app exibe o passo a passo:

| Dispositivo | Navegador | Onde o app aparece |
|---|---|---|
| Windows | Chrome ou Edge | Menu Iniciar, barra de tarefas |
| Linux | Chrome, Chromium ou Edge | Menu de aplicativos |
| Android (celular e tablet) | Chrome, Edge ou Samsung Internet | Gaveta de aplicativos |
| iPhone e iPad | Safari › Compartilhar › Adicionar à Tela de Início | Tela de Início |

O Firefox para computador não instala aplicativos web; use Chrome, Edge ou Chromium.

## Isolamento em relação aos outros apps

Todos os repositórios publicados em `eguilherme88-wq.github.io` dividem o mesmo domínio e, portanto, o mesmo armazenamento do navegador. Para não haver conflito:

- **Identidade própria do app:** `id`, nome, ícone e `scope` exclusivos no `manifest.webmanifest`. O sistema operacional instala o Partner como um aplicativo separado.
- **Service worker restrito à pasta** `/analise-critica/`: não intercepta páginas dos outros apps.
- **Caches com prefixo** `partner-acd-`: na atualização, o app só apaga os próprios caches.
- **Dados com prefixo** `partner-acd:` no `localStorage` e no `sessionStorage` (dados, tema e sessão de login). Na primeira abertura, os dados da chave antiga `analise-critica-v1` são copiados, sem apagar o original.

## Arquivos

```
index.html              aplicativo (arquivo único)
manifest.webmanifest    identidade do app instalado
sw.js                   funcionamento offline
icons/                  ícones (Windows, Linux, Android, iOS)
```

Para publicar uma nova versão, altere os arquivos e aumente `VERSAO` em `sw.js`; os apps instalados se atualizam na próxima abertura.

© Partner. Todos os direitos reservados.
