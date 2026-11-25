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

## Banco de dados (Firebase) e acesso por biometria

Com o Firebase configurado, os dados ficam na nuvem (Cloud Firestore) e são os mesmos em todos os aparelhos. Sem configuração, o app continua salvando só no navegador.

**Configurar uma vez:**

1. [Console do Firebase](https://console.firebase.google.com/) › **Criar projeto** (o Google Analytics pode ficar desativado).
2. **Authentication** › Começar › Método de login › ative **E-mail/senha**.
3. **Firestore Database** › Criar banco de dados › local `southamerica-east1 (São Paulo)` › modo de produção.
4. Em **Firestore › Regras**, cole o conteúdo de `firestore.rules` e clique em **Publicar**.
5. **Configurações do projeto** › Seus apps › ícone **Web (`</>`)** › registre o app › copie os valores de `firebaseConfig` para `firebase-config.js` e publique no GitHub.

**Primeiro acesso:** abra o app, informe o e-mail e a senha da conta da empresa e toque em **Primeiro acesso: criar a conta**. Essa conta vira a dona do banco de dados (só ela lê e grava os dados) e os dados que já estavam no aparelho são enviados para a nuvem. Nos demais aparelhos, use **Conectar** com o mesmo e-mail e senha. Depois disso, cada pessoa entra com o próprio login do sistema.

**Biometria:** no celular, depois de entrar com login e senha, o app oferece **Ativar biometria** (também em **Minha conta**). Daí em diante, a pessoa entra e assina atas com a impressão digital ou o reconhecimento facial do aparelho. A biometria vale só para aquele aparelho e é desativada automaticamente quando a senha da pessoa é trocada.

## Arquivos

```
index.html              aplicativo (arquivo único)
manifest.webmanifest    identidade do app instalado
sw.js                   funcionamento offline
firebase-config.js      configuração do projeto Firebase
firestore.rules         regras de segurança do banco de dados
lib/firebase/           SDK do Firebase 10.14.1 (funciona offline)
icons/                  ícones (Windows, Linux, Android, iOS)
```

Para publicar uma nova versão, altere os arquivos e aumente `VERSAO` em `sw.js`; os apps instalados se atualizam na próxima abertura.

© Partner. Todos os direitos reservados.
