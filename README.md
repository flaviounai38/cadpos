# Cadastro POS (Netlify)

Este projeto salva os cadastros para **todos** os usuários usando:
- Netlify Functions
- Netlify Blobs (armazenamento / “banco” simples)

## Importante
Para Functions + Blobs funcionarem, publique via **Git** (recomendado) ou **Netlify CLI**,
porque o deploy manual por arrastar/soltar pode não instalar dependências da Function.

## Deploy via Git (recomendado)
1) Suba esta pasta para um repositório no GitHub.
2) No Netlify: Add new site -> Import an existing project.
3) Build command: (vazio)
4) Publish directory: `.`
5) Deploy.

## (Opcional) Proteger escrita
Crie a env var `ADMIN_KEY` no Netlify. Depois, apenas quem enviar o header `X-Admin-Key`
conseguirá gravar (PUT) ou limpar (DELETE) os dados.
