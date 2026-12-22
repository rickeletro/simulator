---
name: add-cnae
description: Guia padronizado para adicionar novas profissões ou CNAEs ao catálogo pesquisável src/data/cnaes.ts garantindo elegibilidade MEI e redutor setorial LC 214/2025 corretos.
---

# Skill: Adicionar Novo CNAE (`add-cnae`)

Siga este fluxo para incluir uma nova profissão ou atividade econômica no simulador sem introduzir erros de enquadramento tributário.

## Checklist de Verificação Legal

Antes de editar o arquivo, valide três pontos:

1. **`isMeiAllowed` (boolean):**
   - Consulte a lista oficial de ocupações permitidas no MEI (Resolução CGSN nº 140 / Portal do Empreendedor).
   - Profissões intelectuais regulamentadas por conselho (ex.: médico, advogado, engenheiro, desenvolvedor, designer gráfico de criação, contador) são `false`.

2. **`activityType`:**
   - `'commerce'`: comércio ou indústria (ICMS fixo + 8% parcela isenta IRPF MEI).
   - `'service'`: prestação de serviços em geral (ISS fixo + 32% parcela isenta IRPF MEI).
   - `'commerce_and_service'`: atividade mista (ICMS + ISS + 8% parcela isenta conservadora).
   - `'passenger_transport'`: transporte de passageiros (ISS fixo + 16% parcela isenta IRPF MEI).

3. **`ivaReductionTier` (LC 214/2025):**
   - `'none'`: alíquota padrão (0% de redução).
   - `'intellectual_30'`: profissões do rol taxativo do Art. 127 (redução de 30%).
   - `'health_education_60'`: saúde humana e serviços do Anexo III (redução de 60%).

## Formato da Entrada em `src/data/cnaes.ts`

```ts
{
  code: '6201-5/01',
  name: 'Desenvolvedor de Software / Programador',
  category: 'Tecnologia e TI',
  activityType: 'service',
  isMeiAllowed: false,
  ivaReductionTier: 'none',
  keywords: ['programador', 'dev', 'software', 'ti', 'sistemas'],
}
```

## Validação Final

1. Confirme que não há duplicidade de `code` (ou use sufixo claro caso represente ocupação distinta do mesmo CNAE).
2. Inclua palavras-chave sem acento e sinônimos comuns buscados por usuários brasileiros.
3. Adicione ao menos um teste em `src/engine/taxEngine.test.ts` validando busca e enquadramento caso a profissão represente uma nova regra.
4. Execute `npm run typecheck && npm test`.
