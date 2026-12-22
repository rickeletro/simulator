# Regras Tributárias (Base 2027) — Fonte Única de Verdade

> **Data da pesquisa e verificação:** `22/12/2026`  
> Qualquer alteração futura em alíquotas, tetos ou fórmulas deve ser feita via skill `update-tax-table` e validada pela suíte `src/engine/taxEngine.test.ts`.

## Fontes Oficiais e Referências Legais

| Norma / Fonte | Escopo | Valores Verificados (Base 2027) |
| :--- | :--- | :--- |
| **Lei nº 15.270/2025** | Isenção e faixa de transição do IRPF (vigência 2026, efeitos plenos na declaração 2027) | Isenção total até **R$ 5.000,00/mês**; redução linear de **R$ 5.000,01 a R$ 7.350,00/mês** |
| **Receita Federal (Tabela IRRF/IRPF)** | Tabela progressiva mensal e lucro presumido do MEI | Faixas de 0% a 27,5%, desconto simplificado mensal **R$ 607,20**; parcelas isentas MEI: 8%, 16%, 32% |
| **LC nº 214/2025** | Regulamentação da Reforma Tributária (IBS/CBS), Nanoempreendedor e redutores | Nanoempreendedor < 50% do teto MEI; redução de **30%** (Art. 127 — intelectuais) e **60%** (Arts. 128/130 e Anexo III — saúde) |
| **Resolução SF nº 61/2026** | Alíquota de referência da CBS para 2027 | CBS de referência **10,5%**; com ajuste de transição (-0,1 p.p.) → **10,4% CBS + 0,1% IBS = 10,5%** |
| **Ministério da Fazenda / Projeções 2026** | Estimativa da alíquota cheia pós-transição | Faixa estimada de **27,9% a 28,0%** (adotado **28,0%** = 10,5% CBS + 17,5% IBS; estimativa inicial de 2024 era 26,5%) |
| **LC nº 238/2026** | Atualização do teto do MEI | 2026: R$ 81.000; **2027: R$ 110.000,00**; 2028 previsto: R$ 140.000 |
| **LOA 2027 (Congresso Nacional)** | Salário mínimo projetado para 2027 | **R$ 1.743,00** (sujeito a confirmação pelo decreto presidencial anual); INSS 2027 teto projetado **R$ 8.890,00** |

---

## Invariantes Invioláveis do Motor de Cálculo

### 1. Separação de Fato Gerador
- **IRPF (Renda):** Incide sobre o que a pessoa *ganha* (receita líquida / lucro / salário). Isenção total para rendimentos mensais `<= R$ 5.000,00`.
- **IBS e CBS (Consumo):** Incidem sobre o que a pessoa *vende/fatura* (**receita bruta**), **independentemente** da isenção do IRPF.
- **Invariante:** Um autônomo vedado ao MEI faturando R$ 4.500,00/mês paga **R$ 0,00 de IRPF**, mas **paga IBS e CBS > 0** no CPF.

### 2. IRPF Mensal (Lei nº 15.270/2025)
1. **Tabela Progressiva Mensal:**
   - Até `R$ 2.428,80`: `0%` (dedução `R$ 0,00`)
   - `R$ 2.428,81` a `R$ 2.826,65`: `7,5%` (dedução `R$ 182,16`)
   - `R$ 2.826,66` a `R$ 3.751,05`: `15,0%` (dedução `R$ 394,16`)
   - `R$ 3.751,06` a `R$ 4.664,68`: `22,5%` (dedução `R$ 675,49`)
   - Acima de `R$ 4.664,68`: `27,5%` (dedução `R$ 908,73`)
2. **Base de cálculo:** `max(0, rendimentoTributavelMensal - max(inssDedutivel, 607.20))`.
3. **Redutor adicional da Lei nº 15.270/2025** (aplicado sobre o imposto da tabela progressiva):
   - Se `rendimentoTributavelMensal <= 5000`: imposto final = **`0`** (redutor máximo `R$ 312,89`).
   - Se `5000 < rendimentoTributavelMensal <= 7350`: `redutor = max(0, 978.62 - 0.133145 * rendimentoTributavelMensal)`.
   - Se `rendimentoTributavelMensal > 7350`: `redutor = 0`.

### 3. IBS e CBS (Cenários e Redutores)
- **`transition_2027` (Padrão):** `10,4%` CBS + `0,1%` IBS = **`10,5%`** (`0.105`).
- **`full_rate` (Estimativa Pós-transição):** `10,5%` CBS + `17,5%` IBS = **`28,0%`** (`0.28`).
- **Redutores Setoriais (LC 214/2025):**
  - `none`: fator `1.0` (0% de redução) — comércio, serviços gerais, TI, design, marketing.
  - `intellectual_30`: fator `0.7` (30% de redução) — Art. 127 (advogado, contador, engenheiro, arquiteto, administrador, economista, educação física).
  - `health_education_60`: fator `0.4` (60% de redução) — Arts. 128/130 e Anexo III (médico, dentista, psicólogo, fisioterapeuta, nutricionista, fonoaudiólogo).

### 4. Nanoempreendedor (LC nº 214/2025 + LC nº 238/2026)
- **Teto 2027:** Receita bruta anual **estritamente menor** que `R$ 55.000,00` (`annualRevenue < 55000`, equivalente a 50% do teto MEI de R$ 110.000).
- **Elegibilidade obrigatória:** `cnae.isMeiAllowed === true && annualRevenue < 55000`.
- **Benefício:** Não contribuinte de IBS e CBS (`R$ 0,00`). Ainda sujeito a IRPF (zerado se <= R$ 5.000/mês) e INSS contribuinte individual.
- **Borda exata:** `R$ 54.999,99` é elegível; `R$ 55.000,00` é **inelegível**.

### 5. MEI 2027 (LC nº 238/2026)
- **Teto 2027:** Receita bruta anual **menor ou igual** a `R$ 110.000,00` (`annualRevenue <= 110000`).
- **Elegibilidade obrigatória:** `cnae.isMeiAllowed === true && annualRevenue <= 110000`.
- **DAS Mensal 2027 (5% SM R$ 1.743 = R$ 87,15 + tributo fixo):**
  - Comércio / Indústria (`commerce`): `R$ 88,15/mês` (INSS + R$ 1,00 ICMS).
  - Serviços / Transporte de passageiros (`service`, `passenger_transport`): `R$ 92,15/mês` (INSS + R$ 5,00 ISS).
  - Comércio e Serviços (`commerce_and_service`): `R$ 93,15/mês` (INSS + R$ 1,00 ICMS + R$ 5,00 ISS).
- **IBS e CBS por fora:** `R$ 0,00` (recolhimento unificado no DAS).
- **IRPF do titular:** Lucro tributável anual = `max(0, max(0, receitaAnual - despesasAnuais) - receitaAnual * parcelaIsenta)`, onde `parcelaIsenta` é `8%` (comércio/misto), `16%` (transporte de passageiros) ou `32%` (serviços).

### 6. INSS Contribuinte Individual (CPF e Nanoempreendedor)
- Quando `receitaBrutaMensal <= 0`, INSS = `R$ 0,00`.
- **`normal_20` (Padrão):** `20%` sobre `clamp(rendaMensal, 1743.00, 8890.00)` (piso `R$ 348,60`, teto `R$ 1.778,00`).
- **`simplified_11` (Opcional):** `11%` sobre salário mínimo (`R$ 191,73/mês`).
