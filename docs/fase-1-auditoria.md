# Auditoria Fase 1

## Escopo

Auditoria do código local e dos artefatos publicados, comparando o portfólio com a fonte de verdade do objetivo. Nenhum conteúdo novo de experiência, projeto, certificação ou métrica foi criado.

| ID | Severidade | Onde | Evidência | Correção |
| --- | --- | --- | --- | --- |
| F1-01 | Crítico | `index.html`, Hero | A foto original era carregada diretamente e usada em `og:image`; a foto tem cerca de 1,83 MB. | Derivada `public/images/kevin-costa-web.jpg`, original preservada, OG dedicado criado. |
| F1-02 | Alto | `index.html`, `styles.css` | `theme-color` e tokens finais divergiam da paleta obrigatória. | Tokens consolidados na paleta Obsidian/Charcoal Silk/Shadowed Ash/Cool Concrete/Morning Mist. |
| F1-03 | Alto | SEO | Faltavam OG completo, manifest, Apple icon e JSON-LD; HTML inicial dependia só do React. | Metadados, manifest, ícones e `noscript` semântico adicionados. |
| F1-04 | Alto | Motion | `split(' ')`, uma única coreografia de fade-up e ausência de scrub por rolagem. | `Intl.Segmenter`, `ScrubWords`, `ScrubChars`, `LineReveal`, `FocusReveal` e tokens em `src/lib/motion.ts`. |
| F1-05 | Alto | Conteúdo | Strings auxiliares e links estavam espalhados no JSX. | Navegação, labels, interesses, ferramentas e textos auxiliares centralizados em `src/data/site.ts`. |
| F1-06 | Médio | Layout | Cards de habilidades e perfil eram grades regulares; certificados dependiam de sobrescritas CSS. | Bento grid, lista editorial/accordion, CSS consolidado e tool cards com 3D CSS sutil. |
| F1-07 | Médio | Segurança | Não havia headers de hardening no repositório. | `vercel.json` adiciona CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy e Permissions-Policy. |
| F1-08 | Médio | Responsividade | Uso de `100vh`, controles pequenos e ausência de limites claros em textos. | `svh`, safe-area, alvos mínimos e regras de quebra responsiva. |
| F1-09 | Médio | Performance | Favicon Skytech e certificados são assets grandes para seus tamanhos de renderização. | Mantido o asset oficial e área visual correta; compressão adicional do favicon depende de encoder disponível. |

## Não verificado

Lighthouse com CPU 4×/4G, LCP/CLS/INP reais, 60 fps, Safari iOS/VoiceOver, zoom real de 200%, fonte de sistema aumentada e teste físico em notch não estavam disponíveis nesta etapa. `npm audit` também ficou inconclusivo por falha de DNS para `registry.npmjs.org`.

## Evidências locais

- TypeScript: `npx tsc -b --pretty false` aprovado.
- Build Vite gerado em `dist/`; bundle JS medido anteriormente em aproximadamente 96,5 KB gzip.
- Foto original permanece em `public/images/original/` e não é carregada pela aplicação.
- Projetos continuam com array vazio em `src/data/projects.ts`.
