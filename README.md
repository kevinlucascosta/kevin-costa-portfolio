# Kevin Costa — Portfólio

Portfólio pessoal em React, TypeScript e Vite. A experiência usa Framer Motion para revelações suaves, progresso de rolagem e microinterações, respeitando `prefers-reduced-motion`.

Repositório: https://github.com/kevinlucascosta/kevin-costa-portfolio  
Deploy: https://kevin-costa-portfolio.vercel.app/

## Rodar localmente

```bash
npm install
npm run dev
```

Para build de produção: `npm run build`. Para conferir o build: `npm run preview`.

## Conteúdo e projetos

- Edite textos e links em `src/data/site.ts`.
- Adicione projetos reais no array vazio de `src/data/projects.ts` usando os campos tipados no arquivo.
- O array de projetos está vazio de propósito: nenhum card fictício é renderizado.
- Os certificados fornecidos ficam em `public/certificates/`; as imagens de visualização foram giradas para corrigir a orientação e os PDFs originais permanecem preservados na mesma pasta.
- A logo fornecida da Skytech fica em `public/images/skytech-logo.png` e aparece apenas como link externo neutro, sem afirmar vínculo profissional.

## Fotografia

A foto original está em `public/images/original/kevin-costa-original.png`. Para trocar, substitua o arquivo mantendo o nome e atualize `width`/`height` em `src/main.tsx` se a proporção mudar. A imagem não recebe filtros, cortes ou alterações de composição.

## Deploy na Vercel

Importe o repositório na Vercel. O framework será detectado como Vite; o comando de build é `npm run build` e a pasta de saída é `dist`.

## PENDENTES E CONFERÊNCIAS

- Confirmar se o número de WhatsApp `+55 94 9166-7518` está correto: a parte local tem 8 dígitos, enquanto celulares brasileiros normalmente têm 9.
- Confirmar se o título profissional deve permanecer “Técnico em Informática” ou mudar para “Estudante de Informática” até a conclusão do curso.
- A logo oficial da Skytech foi adicionada conforme o arquivo fornecido; confirmar autorização de uso antes do deploy público.
- `title` e `meta description` de SEO podem ser alterados posteriormente.
- A fotografia foi incluída, preservada e usada sem alteração.

## Auditoria e motion

- O relatório da auditoria está em `docs/fase-1-auditoria.md`.
- A matriz de motion está em `docs/motion.md`.
- `src/lib/motion.ts` concentra durações, curvas e distâncias.
- A camada 3D desta versão usa CSS 3D leve nas ferramentas, sem WebGL ou dependência nova, para preservar o desempenho e o fallback estático. A fotografia não recebe parallax, shader, filtro ou distorção.
- A imagem original é preservada em `public/images/original/`; a aplicação usa a derivada `public/images/kevin-costa-web.jpg`.
- O array de projetos permanece vazio até que projetos reais sejam fornecidos.
