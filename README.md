# Simulador Tributário 2027 — CPF vs. Nanoempreendedor vs. MEI

Aplicação web leve, acessível e pronta para deploy no **GitHub Pages** que compara a carga tributária estimada em **2027** entre **CPF Autônomo**, **Nanoempreendedor** e **MEI**, separando corretamente o fato gerador do **IRPF (renda)** e do **IBS/CBS (consumo)**.

---

## Principais Premissas Tributárias (Base 2027)

> Valores verificados em **22/12/2026** e documentados com fontes oficiais em [`.agents/rules/tax-rules.md`](.agents/rules/tax-rules.md).

| Tributo / Regime | Regra adotada (2027) | Base Legal |
| :--- | :--- | :--- |
| **IRPF** | Isenção total até **R$ 5.000,00/mês**; redução gradual entre R$ 5.000,01 e R$ 7.350,00/mês | Lei nº 15.270/2025 |
| **IBS + CBS (Transição 2027)** | **10,5%** (CBS efetiva 10,4% + IBS 0,1%) | LC nº 214/2025 · Res. SF nº 61/2026 |
| **IBS + CBS (Alíquota Cheia Estimada)** | **28,0%** (chave selecionável no simulador) | Projeções pós-transição Fazenda (2026) |
| **Redutores Setoriais** | **30%** profissões intelectuais (Art. 127) · **60%** saúde humana (Anexo III) | LC nº 214/2025 |
| **Nanoempreendedor** | PF com CNAE permitido no MEI e receita anual **< R$ 55.000,00** (isento de IBS/CBS) | LC nº 214/2025 · LC nº 238/2026 |
| **MEI 2027** | Teto **R$ 110.000,00/ano** · DAS fixo estimado de R$ 88,15 a R$ 93,15/mês | LC nº 238/2026 · LOA 2027 |
| **INSS Autônomo** | SM projetado **R$ 1.743,00** · Teto projetado **R$ 8.890,00** (planos 20% ou 11%) | LOA 2027 |

---

## Como rodar localmente

```bash
# 1. Instalar dependências
npm install

# 2. (Opcional) Criar arquivo de ambiente local
cp .env.example .env.local

# 3. Subir servidor de desenvolvimento
npm run dev
```

### Scripts de verificação e testes

```bash
npm run typecheck      # Valida TypeScript em modo estrito
npm test               # Executa todos os testes (Vitest + RTL)
npm run test:watch     # Modo observação
npm run test:coverage  # Gera relatório de cobertura em coverage/
npm run build          # Gera bundle de produção em dist/
npm run preview        # Visualiza o build local
```

---

## Como configurar o Google AdSense (`ca-pub-XXXX`)

O componente reutilizável está em [`src/components/AdSlot.tsx`](src/components/AdSlot.tsx). Em ambiente de desenvolvimento (ou sem ID configurado), ele exibe placeholders discretos com altura mínima reservada para evitar *layout shift* (CLS).

Para ativar anúncios reais em produção:

1. No arquivo `.env.local` (ou nas **Variables** do repositório no GitHub):
   ```env
   VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
   ```
2. Em [`src/App.tsx`](src/App.tsx), substitua os valores de `slotId` pelos IDs numéricos criados no painel do Google AdSense:
   - `topo-hero-banner` (horizontal, abaixo do hero)
   - `lateral-desktop-topo` (rectangle, sidebar desktop)
   - `lateral-desktop-vertical` (vertical, sidebar desktop)
   - `entre-resultado-rodape` (horizontal, após o comparativo)
3. O script oficial `adsbygoogle.js` é injetado automaticamente apenas quando `import.meta.env.PROD` for verdadeiro e `VITE_ADSENSE_CLIENT_ID` estiver preenchido.

---

## Como conectar o webhook do Email Gate (Formspree / Make / n8n)

O simulador libera a **1ª consulta gratuitamente** e, a partir da **2ª simulação**, exibe um modal amigável (`EmailGateModal`) para capturar o e-mail do usuário.

Sem webhook configurado, os leads são salvos localmente no `localStorage` (`sim2027_leads_local`) com um log discreto apenas em desenvolvimento.

### Opção rápida e gratuita: Formspree

1. Crie uma conta gratuita em https://formspree.io e crie um novo formulário.
2. Copie a URL do endpoint (ex.: `https://formspree.io/f/abcdwxyz`).
3. Configure a variável de ambiente:
   ```env
   VITE_LEAD_WEBHOOK_URL=https://formspree.io/f/abcdwxyz
   ```
4. A aplicação envia um `POST` JSON com:
   ```json
   {
     "email": "usuario@dominio.com.br",
     "source": "simulador-tributario-2027",
     "timestamp": "2026-12-22T15:00:00.000Z",
     "cnaeCode": "4321-5/00",
     "cnaeName": "Eletricista Independente",
     "rateScenario": "transition_2027",
     "billingPeriod": "monthly",
     "grossRevenue": 4000
   }
   ```
   O mesmo formato funciona nativamente com **Make**, **n8n**, **Zapier** ou qualquer API REST/Google Apps Script.

---

## Deploy no GitHub Pages

O workflow já está pronto em [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

1. No GitHub, acesse **Settings → Pages → Build and deployment**.
2. Em **Source**, selecione **GitHub Actions**.
3. (Opcional) Em **Settings → Secrets and variables → Actions → Variables**, cadastre:
   - `VITE_ADSENSE_CLIENT_ID`
   - `VITE_LEAD_WEBHOOK_URL`
4. Faça push para a branch `main`. O workflow executará automaticamente:
   - `npm ci`
   - `npm run typecheck`
   - `npm test`
   - `npm run build` (com `VITE_BASE_PATH` configurado para o nome do repositório)
   - Deploy automático para o GitHub Pages.

---

## Stack Agêntica do Repositório

```text
.agents/
├── rules/
│   ├── architecture.md   # Separação engine vs UI e tipagem estrita
│   ├── tax-rules.md      # Premissas 2027, invariantes e fontes oficiais
│   └── ui-ux.md          # Acessibilidade, <dialog> nativo e AdSlots
├── skills/
│   ├── update-tax-table/ # Checklist para atualizar alíquotas e tetos
│   └── add-cnae/         # Checklist para adicionar novas profissões
└── specs/
    └── calculator-spec.md # Especificação funcional completa e Email Gate
```

---

## Aviso Legal

Este simulador tem caráter **estimativo e educacional**. As regras de 2027 combinam normas publicadas (Lei nº 15.270/2025, LC nº 214/2025, LC nº 238/2026 e Resolução SF nº 61/2026) e projeções orçamentárias (salário mínimo e teto do INSS da LOA 2027). Antes de tomar decisões fiscais ou abrir/alterar CNPJ, consulte um contador registrado no CRC.
