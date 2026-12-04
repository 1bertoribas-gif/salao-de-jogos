# Salão de Jogos — Portal Multiplayer

Portal web estático que reúne seus **9 jogos de tabuleiro multiplayer** em um único site pronto para rodar localmente e publicar gratuitamente na internet.

## Jogos incluídos

1. **7 Wonders Duel** (`jogos/7-wonders-duel/index.html`) — Duelo 1v1 • Online P2P e vs IA
2. **AZUL — Palácio de Évora** (`jogos/azul-multiplayer/index.html`) — 2 a 4 jogadores • Online P2P e Bots
3. **BANG! Velho Oeste** (`jogos/bang-web/index.html`) — 2 a 7 jogadores • Online P2P e Bots
4. **Castelos da Borgonha** (`jogos/castelos-borgonha/index.html`) — 2 a 4 jogadores • Online P2P e Bots
5. **Hive Online** (`jogos/hive-multiplayer/index.html`) — Duelo 1v1 • Online P2P
6. **Kelp: Tubarão vs Polvo** (`jogos/kelp-tubarao-vs-polvo/index.html`) — Duelo 1v1 • Online P2P
7. **Jaipur — Bazar Real** (`jogos/jaipur-online/index.html`) — Duelo 1v1 • Online P2P e vs IA
8. **DIXIT — Fábula Onírica** (`jogos/dixit-online/index.html`) — 3 a 8 jogadores • Online P2P
9. **Citadels — Cidadelas** (`jogos/citadels/index.html`) — 2 a 7 jogadores • Online P2P e Bots

Todos os jogos incluem um botão flutuante discreto (`← Portal`) no canto inferior esquerdo (recolhível e arrastável) para retornar ao catálogo sem perder a compatibilidade com links de convite (`?room=...`).

---

## Como abrir no seu computador

- **Jeito mais fácil:** dê duplo clique em `abrir-portal.bat`.
- **Ou via PowerShell:** execute `.\servir-local.ps1` e acesse `http://localhost:8080/`.

> Também funciona abrindo o arquivo `index.html` diretamente no navegador, mas usar o servidor local (`abrir-portal.bat`) garante comportamento idêntico ao site publicado.

---

## Como hospedar online de graça

Todo o projeto é 100% estático (HTML, CSS e JavaScript puro) e os jogos usam WebRTC P2P no navegador, então qualquer hospedagem estática gratuita funciona:

### 1. Netlify Drop (mais rápido — sem instalar nada)
1. Acesse [https://app.netlify.com/drop](https://app.netlify.com/drop) e entre com sua conta gratuita.
2. Arraste a pasta **`portal-jogos`** inteira para a área indicada na página.
3. Em poucos segundos seu site estará no ar com HTTPS pronto para compartilhar.

### 2. Cloudflare Pages
1. No painel do Cloudflare Pages, selecione **Create a project → Direct Upload**.
2. Envie a pasta **`portal-jogos`** e publique.

### 3. GitHub + Vercel (atualização automática)
1. Envie o conteúdo da pasta **`portal-jogos`** para um repositório no GitHub.
2. Importe esse repositório na Vercel (`vercel.com/new`). Os arquivos `vercel.json`, `package.json` e `scripts/build-vercel.mjs` já estão prontos.

### 4. GitHub Pages
1. Suba os arquivos da pasta **`portal-jogos`** para um repositório no GitHub.
2. Vá em **Settings → Pages**, escolha **Deploy from a branch** (`main` / `/(root)`) e salve.

---

## Como adicionar novos jogos no futuro

1. Copie a pasta do novo jogo para `jogos/<nome-do-jogo>/index.html`.
2. (Opcional) Antes de `</body>` no `index.html` do jogo, adicione:
   ```html
   <script src="../../portal-back.js" defer></script>
   ```
3. Abra `games.js` e adicione um novo bloco ao array `window.GAMES_CATALOG` seguindo o padrão dos jogos existentes.
