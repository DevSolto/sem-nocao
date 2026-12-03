# Sem Noção

Jogo de cartas pesado, estilo Cartas Contra a Humanidade, para jogar presencialmente com cada pessoa no próprio celular.

## Rodar

```bash
npm install
npm run dev      # servidor :3001 + Vite :5173 (abre no celular pelo IP da rede)
```

Produção (um processo só, servidor entrega o site e o WebSocket):

```bash
npm run build
npm start        # http://localhost:3001
```

Testes do servidor (partida completa com bots, reconexão, queda rápida):

```bash
npm test
```

Encher uma sala com bots para testar sozinho:

```bash
node server/test/fill-room.js CODIGO 2
```

## Estrutura

- `server/` — Node + `ws`. `game.js` tem todas as regras; `index.js` faz WebSocket e serve `client/dist`.
- `server/data/` — `frases.json` (cartas pretas, com `lacunas`) e `complementos.json` (cartas brancas).
- `client/` — Vite + React + TypeScript + Tailwind v4 + Motion + react-parallax-tilt. PWA instalável.

## Regras

- 3 a 10 jogadores. Juiz gira a cada rodada.
- Cada um tem 10 cartas e joga quantas a frase pede.
- Juiz escolhe a resposta anônima; dono ganha 1 ponto. Primeiro a chegar na meta vence.
- Timer no servidor (padrão 60s resposta, 45s juiz). Quem cai tem 15s pra voltar sem perder a vez.

## Deploy (Render + Vercel)

Site na Vercel, servidor de WebSocket no Render. Salas ficam em memória: reiniciar o servidor encerra as partidas.

### 1. Servidor no Render

1. Render → **New → Blueprint** → escolha este repositório. Ele lê o `render.yaml` (pasta `server/`, plano free).
2. Anote a URL gerada, ex.: `https://sem-nocao.onrender.com`. Teste em `/health` (responde `ok`).
3. Depois de criar o site na Vercel, preencha `ALLOWED_ORIGINS` com o domínio dela (ex.: `https://sem-nocao.vercel.app`).

Plano free dorme após ~15 min sem uso; a primeira conexão do dia leva até 1 min. O app avisa e reconecta sozinho.

### 2. Site na Vercel

1. Vercel → **Add New → Project** → importe o repositório.
2. **Root Directory:** `client` (o resto vem do `client/vercel.json`).
3. **Environment Variable:** `VITE_WS_URL` = `wss://SEU-SERVICO.onrender.com/ws`.
4. Deploy. Se mudar a variável depois, faça redeploy (ela entra no build).

### Alternativa: tudo no Render

O servidor também entrega o site se `client/dist` existir. Mude o `buildCommand` para `cd .. && npm install && npm run build` e o `rootDir` para a raiz; aí não precisa da Vercel.
