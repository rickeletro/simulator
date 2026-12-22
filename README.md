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

## Checklist de Aprovação no Google AdSense e Domínio Próprio

O site já atende aos quatro pré-requisitos exigidos pelo Google AdSense:

- **Conteúdo original e útil:** artigo explicativo e FAQ na página inicial + página dedicada **Guia 2027** (`#/guia-reforma-2027`) com tabelas e 3 exemplos numéricos reais.
- **Navegação clara e desempenho:** menu responsivo (`SiteHeader`) e rodapé estruturado (`SiteFooter`), carregamento leve e leitura otimizada para celular.
- **Páginas institucionais e LGPD:** **Sobre** (`#/sobre`), **Contato** (`#/contato`), **Política de Privacidade** (`#/politica-de-privacidade` com disclosure obrigatório de cookies do Google e botão para limpar dados locais), **Termos de Uso** (`#/termos-de-uso`) e banner discreto de privacidade.
- **Automação de AdSense, `ads.txt` e domínio próprio:** configurável 100% por variáveis de ambiente no build (sem precisar editar o código).

### Passo 1 — Configurar DNS do domínio `simulador2027.site` na GoDaddy

O projeto já está configurado com o domínio padrão **`simulador2027.site`** (`CNAME`, `base: '/'`, `robots.txt`, `sitemap.xml` e tag `canonical`).

No painel DNS da **GoDaddy** (`simulador2027.site` → **Gerenciar DNS**), remova qualquer registro `A` ou `CNAME` antigo/estacionado de `@` ou `www` e adicione:

| Tipo | Nome | Valor | TTL |
| :--- | :--- | :--- | :--- |
| `A` | `@` | `185.199.108.153` | Padrão (600s / 1h) |
| `A` | `@` | `185.199.109.153` | Padrão (600s / 1h) |
| `A` | `@` | `185.199.110.153` | Padrão (600s / 1h) |
| `A` | `@` | `185.199.111.153` | Padrão (600s / 1h) |
| `CNAME` | `www` | `rickeletro.github.io` | Padrão (600s / 1h) |

*(Opcional — IPv6)* Registros `AAAA` para `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.

Depois, no GitHub (**Settings → Pages**):
1. Em **Custom domain**, preencha `simulador2027.site` e clique em **Save**.
2. Aguarde a verificação de DNS e marque **Enforce HTTPS**.

*(Opcional)* Em **Settings → Secrets and variables → Actions → Variables**, você pode definir `VITE_SITE_CONTACT_EMAIL` para exibir seu e-mail público nas páginas de Contato e Privacidade.

### Passo 2 — Configure seu Google AdSense (`ca-pub-XXXX`)

1. Acesse https://adsense.google.com, cadastre seu domínio próprio e copie seu **Publisher ID** (`ca-pub-XXXXXXXXXXXXXXXX`).
2. Em **Settings → Secrets and variables → Actions → Variables** no GitHub, adicione:
   ```env
   VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
   ```
3. *(Opcional — blocos manuais além dos Auto Ads):* crie os blocos de anúncio Display no painel do AdSense e adicione os IDs numéricos correspondentes:
   ```env
   VITE_ADSENSE_SLOT_TOP=1234567890
   VITE_ADSENSE_SLOT_SIDEBAR_TOP=1234567891
   VITE_ADSENSE_SLOT_SIDEBAR_VERTICAL=1234567892
   VITE_ADSENSE_SLOT_IN_CONTENT=1234567893
   ```
4. No próximo deploy automático, o build fará tudo sozinho:
   - Injeta `<meta name="google-adsense-account">` e `<script src="...adsbygoogle.js">` no `<head>` do `index.html`.
   - Gera `dist/ads.txt` na raiz do site (`google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`).
   - Em produção sem `slotId` numérico configurado, os blocos manuais ficam ocultos para nunca exibir caixas vazias durante a análise do Google.
5. Volte ao painel do AdSense e clique em **Solicitar revisão**.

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
