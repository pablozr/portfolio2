# Portfólio de vendas do Pablo

Ainda não publicado. Publicar depende do Pablo ver e aprovar.

## Abrir no computador

Nesta pasta, no terminal:

    npm install
    npm run build
    npx vite preview --port 4777

Depois abra http://localhost:4777. O `npm install` só é preciso na primeira vez.

## Trocar o WhatsApp

Mude o número em `src/config.ts` (55 + DDD + número, só dígitos) e rode `npm run build` de novo. Todos os botões usam esse lugar.

## Onde está o quê

- `DESIGN.md`: a ideia e as regras visuais.
- `src/movimento.ts` e `src/passagens.css`: as portas e as passagens entre as seções.
- `entrega/celular.mp4` e `entrega/computador.mp4`: a página rolando. `entrega/desktop-*.png`: momentos dela no computador.
- `entrega/roteiro.json` e `entrega/roteiro-computador.json`: roteiros das duas gravações.
