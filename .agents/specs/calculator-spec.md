# Especificação Funcional — Simulador Tributário 2027

## 1. Inputs do Formulário

| Campo | Tipo | Obrigatório | Regra / Validação |
| :--- | :--- | :---: | :--- |
| **Profissão / CNAE** | Combobox pesquisável | Sim | Seleciona item de `CNAE_CATALOG` (busca por nome, código, categoria e keywords, insensível a acentos). |
| **Período do Faturamento** | Radio (`monthly` / `annual`) | Sim | Padrão: `monthly`. Converte faturamento e despesas para base anual/mensal. |
| **Faturamento Bruto (R$)** | Texto numérico (`inputmode="decimal"`) | Sim | Aceita formato PT-BR (`5.000,00`, `5000`, `R$ 4.500,50`). Negativos são sanitizados no motor e bloqueados no form. |
| **Despesas Dedutíveis (R$)** | Texto numérico (`inputmode="decimal"`) | Não | Padrão: `0`. Representa livro-caixa / custos comprovados do período selecionado. |
| **Cenário IBS/CBS** | Radio (`transition_2027` / `full_rate`) | Sim | Padrão: `transition_2027` (10,5%). Alternativa: `full_rate` (28,0% estimado). |
| **Plano INSS (Avançado)** | Radio (`normal_20` / `simplified_11`) | Não | Padrão: `normal_20` (20% sobre renda, entre piso e teto). Alternativa: `simplified_11` (11% sobre SM). |

## 2. Outputs da Simulação

### 2.1 Comparativo de 3 Cenários
1. **CPF Autônomo (`cpf`):** Sempre elegível. Exibe IRPF, INSS, IBS/CBS, total mensal, total anual, alíquota efetiva e notas didáticas (ex.: isento de IRPF até R$ 5k mas paga IBS/CBS).
2. **Nanoempreendedor (`nanoempreendedor`):** Elegível somente se `cnae.isMeiAllowed && annualGrossRevenue < 55000`. Quando elegível, IBS/CBS = R$ 0,00. Quando inelegível, exibe motivos objetivos.
3. **MEI (`mei`):** Elegível somente se `cnae.isMeiAllowed && annualGrossRevenue <= 110000`. Quando elegível, exibe DAS fixo mensal/anual, IBS/CBS = R$ 0,00 e eventual IRPF sobre lucro excedente à parcela isenta (8%/16%/32%).

### 2.2 Recomendação Inteligente
- Escolhe o regime **elegível** com menor `totalAnnualTax` (desempate: `mei` → `nanoempreendedor` → `cpf`; se receita = 0, `nanoempreendedor` se elegível, senão `cpf`).
- Calcula economia estimada anual e mensal em relação ao `cpf` (`max(0, cpf.totalAnnualTax - melhor.totalAnnualTax)`).
- Exibe **alertas de teto**:
  - `warning`: faturamento `>= 80%` e abaixo do limite (`R$ 44.000`–`R$ 54.999,99` para Nano; `R$ 88.000`–`R$ 110.000` para MEI).
  - `exceeded`: faturamento `>= R$ 55.000` para Nano ou `> R$ 110.000` para MEI.
- Exibe aviso especial recomendando estudo de ME (Simples Nacional / Fator R / Lucro Presumido) quando CNAE for vedado ao MEI ou faturamento exceder R$ 110.000/ano.

### 2.3 Visualização Gráfica
- Barras horizontais proporcionais comparando o imposto anual total por cenário elegível.
- Tabela semântica equivalente para acessibilidade de leitores de tela.

## 3. Fluxo do Email Gate (a partir da 2ª simulação)

Chaves no `localStorage`:
- `sim2027_simulation_count`: contador inteiro de simulações executadas.
- `sim2027_lead_unlocked`: `'true'` quando o usuário já informou um e-mail válido.
- `sim2027_leads_local`: array JSON de leads salvos localmente caso `VITE_LEAD_WEBHOOK_URL` não esteja definida ou falhe.

Máquina de estados:
1. **1ª simulação (`count === 0`):** Libera imediatamente, incrementa `count` para `1` e exibe o resultado.
2. **2ª simulação em diante (`count >= 1 && !unlocked`):** Abre o modal nativo `<dialog>` com mensagem amigável (*"Uau, você está fazendo contas como um CFO!..."*).
3. **Submissão de e-mail inválido:** Exibe erro inline com `aria-invalid="true"` e `aria-describedby`, mantém o modal aberto e foca o campo.
4. **Submissão de e-mail válido:** Envia `POST` JSON para `VITE_LEAD_WEBHOOK_URL` (ou salva em `localStorage` em fallback), define `sim2027_lead_unlocked = 'true'`, fecha o modal, incrementa `count` e executa automaticamente a simulação pendente.
5. **Simulações futuras (`unlocked === true`):** 100% livres, sem reabrir o modal.
