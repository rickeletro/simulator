---
name: update-tax-table
description: Passo a passo seguro para atualizar alíquotas de IBS/CBS, faixas e redutores do IRPF, tetos de Nanoempreendedor e MEI ou salário mínimo no Simulador Tributário 2027.
---

# Skill: Atualizar Tabela Tributária (`update-tax-table`)

Use este procedimento sempre que houver decreto oficial do salário mínimo, portaria do INSS, nova tabela do IRPF, alteração na alíquota de referência de CBS/IBS ou mudança no teto do MEI/Nanoempreendedor.

## Passo a Passo

1. **Pesquisar e validar fontes oficiais:**
   - Verifique o texto legal publicado (Planalto, Receita Federal, Senado Federal, Portal do Empreendedor, LOA/Decreto).
   - Registre a URL oficial, número da norma e data exata da consulta.

2. **Atualizar constantes em `src/engine/taxConstants.ts`:**
   - `irpf`: faixas progressivas, parcelas a deduzir, `exemptMonthlyThreshold`, `transitionMaxMonthlyThreshold`, `transitionReducerFixed`, `transitionReducerSlope`, `simplifiedMonthlyDiscount`.
   - `ibsCbs`: `transition_2027` (`cbs`, `ibs`, `total`), `full_rate` (`cbs`, `ibs`, `total`) e `reductionFactors` (`none`, `intellectual_30`, `health_education_60`).
   - `nano`: `annualCeiling` (sempre 50% do teto do MEI conforme LC 214/2025).
   - `mei`: `annualCeiling`, `dasRates` e `presumedProfitExemptRate`.
   - `inss`: `minimumWage`, `ceiling`, `normalRate`, `simplifiedRate`.

3. **Verificar fórmulas em `src/engine/taxEngine.ts`:**
   - Confirme se a estrutura da fórmula (ex.: redutor linear do IRPF ou critério `< annualCeiling` do Nanoempreendedor) permanece válida.
   - Não quebre os invariantes descritos em `.agents/rules/tax-rules.md`.

4. **Atualizar documentação:**
   - Atualize `.agents/rules/tax-rules.md` com os novos valores, norma e data de consulta.
   - Atualize rótulos exibidos ao usuário em `src/components/SimulatorForm.tsx` caso o percentual de referência mude.

5. **Atualizar e rodar testes de regressão:**
   - Revise os testes de borda em `src/engine/taxEngine.test.ts` (ex.: `54999.99` vs `55000`, `110000` vs `110000.01`, `5000` vs `5000.01`).
   - Execute:
     ```bash
     npm run typecheck && npm test && npm run build
     ```
   - Só conclua quando todos os comandos retornarem código 0.
