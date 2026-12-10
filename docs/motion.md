# Sistema de motion

| Seção | Técnica | Gatilho | Duração/curva | Reduced motion |
| --- | --- | --- | --- | --- |
| Hero | `ScrubChars` na frase e `ScrubWords` na descrição | Progresso do elemento na viewport | Tokens `micro`/`componente`, curva de entrada | Texto completo, sem transformação |
| Sobre | `ScrubWords` | Rolagem entre 0.85 e 0.35 da viewport | Proporcional ao trecho | Texto completo |
| Formação | `FocusReveal` | Entrada única | `componente`, `entrada` | Aparição imediata |
| Habilidades | `FocusReveal` em onda | Entrada única | Atraso curto por posição | Sem deslocamento |
| Ferramentas | `FocusReveal` + inclinação CSS sutil | Entrada e ponteiro fino | `micro`, interação local | Células estáticas |
| Certificados | `FocusReveal` + modal | Entrada/click | `componente`, abertura suave | Sem animação |
| Projetos | `LineReveal` | Entrada única | `componente`, `entrada` | Linha completa |
| Perfil | Lista editorial com `<details>` | Foco/click | Nativo e acessível | Estrutura nativa |
| Contato | `ScrubChars` e `ScrubWords` | Rolagem | Tokens compartilhados | Texto completo |

O texto original permanece no DOM e os spans animados recebem `aria-hidden`; os contêineres recebem o texto completo via `aria-label`.
