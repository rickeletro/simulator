# Regras de Arquitetura — Simulador Tributário 2027

## Princípios Obrigatórios

1. **Desacoplamento Total do Motor Tributário:**
   - Os diretórios `src/engine/` e `src/data/` **nunca** devem importar React, JSX, CSS, APIs de DOM (`window`, `document`, `HTMLElement`) ou `localStorage`.
   - Toda regra tributária reside exclusivamente em funções puras e determinísticas dentro de `src/engine/`.
   - A interface (`src/components/`, `src/App.tsx`) apenas coleta inputs, chama o motor e renderiza o resultado.

2. **Tipagem Estrita (TypeScript):**
   - `strict: true`, `noUncheckedIndexedAccess: true`, `noUnusedLocals: true` e `noUnusedParameters: true` ativos em `tsconfig.app.json`.
   - Proibido usar `any` (exceto casts mínimos e pontuais para atributos HTML experimentais como `closedby` no JSX do React).
   - Constantes tributárias devem usar `as const` em `src/engine/taxConstants.ts`.

3. **Precisão Numérica e Sanitização:**
   - Todo valor monetário de saída deve ser arredondado com `roundCurrency()` (2 casas decimais).
   - Valores de entrada negativos, `NaN` ou `Infinity` devem ser sanitizados para `0` com aviso explícito (`sanitizedInputWarning`).
   - Divisões por zero (ex.: alíquota efetiva quando faturamento = 0) devem sempre retornar `0`.

4. **Isolamento de Integrações Externas:**
   - Variáveis de ambiente públicas usam o prefixo `VITE_` (`VITE_ADSENSE_CLIENT_ID`, `VITE_LEAD_WEBHOOK_URL`, `VITE_BASE_PATH`).
   - Nunca incluir chaves privadas, tokens secretos ou scripts de terceiros hardcoded em produção.
   - O `leadService` deve degradar graciosamente para `localStorage` quando `VITE_LEAD_WEBHOOK_URL` não estiver definida ou houver erro de rede.

5. **Qualidade e Regressão:**
   - Qualquer alteração em `src/engine/` ou `src/data/cnaes.ts` exige atualização e execução de `npm run typecheck`, `npm test` e `npm run build`.
