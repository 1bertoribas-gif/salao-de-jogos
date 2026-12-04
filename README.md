# Salão de Jogos — Portal Multiplayer

Portal web estático que reúne seus **12 jogos de tabuleiro e cartas multiplayer** em um único site pronto para rodar localmente e publicar gratuitamente na internet.

## Jogos incluídos

1. **7 Wonders Duel** (`jogos/7-wonders-duel/index.html`) — Duelo 1v1 • Online P2P e vs IA
2. **AZUL — Palácio de Évora** (`jogos/azul-multiplayer/index.html`) — 2 a 4 jogadores • Online P2P e Bots
3. **BANG! Velho Oeste** (`jogos/bang-web/index.html`) — 2 a 7 jogadores • Online P2P e Bots
4. **Castelos da Borgonha** (`jogos/castelos-borgonha/index.html`) — 2 a 4 jogadores • Online P2P e Bots
5. **Hive Online** (`jogos/hive-multiplayer/index.html`) — Duelo 1v1 • Online P2P
6. **Kelp: Tubarão vs Polvo** (`jogos/kelp-tubarao-vs-polvo/index.html`) — Duelo 1v1 • Online P2P
7. **Jaipur — Bazar Real** (`jogos/jaipur-online/index.html`) — Duelo 1v1 • Online P2P e vs IA
8. **DIXIT — Fábula Onírica** (`jogos/dixit-online/index.html`) — 3 a 8 jogadores • Online P2P
9. **Citadels — Cidadelas** (`jogos/citadels/index.html`) — 2 a 7 jogadores • Online P2P
10. **Truco Raiz** (`jogos/truco/index.html`) — 2 ou 4 jogadores (1v1 / 2v2) • Online P2P e Bots
11. **Brass: Birmingham** (`jogos/brass/index.html`) — 2 a 4 jogadores • Online P2P e Bots
12. **District Noir** (`jogos/noir/index.html`) — Duelo 1v1 • Online P2P e vs IA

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

## Como atualizar jogos e adicionar novos (1 clique)

1. Coloque ou substitua o jogo em `jogos/<nome-do-jogo>/index.html` *(se o jogo estiver hospedado fora, basta colocar a URL em `sourceUrl` no `games.js`)*.
2. Se for um jogo novo, adicione um bloco para ele em `games.js` — os contadores, filtros, busca e o build da Vercel leem tudo diretamente de `games.js`.
3. Dê duplo clique em **`publicar.bat`**: ele compara seus arquivos com o GitHub, envia apenas o que mudou em um único commit e a Vercel atualiza o site automaticamente.
   *(Na 1ª execução, pede apenas um Personal Access Token fino do GitHub para o repositório `salao-de-jogos` e salva criptografado na sua conta do Windows).*
