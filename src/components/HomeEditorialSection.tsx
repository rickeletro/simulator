import { ROUTE_PATHS, type RouteId } from '../routes';
import { BookOpenIcon } from './Icons';

interface HomeEditorialSectionProps {
  readonly onNavigate: (route: RouteId) => void;
}

const FAQ_ITEMS: readonly { readonly q: string; readonly a: string }[] = [
  {
    q: 'Quem ganha até R$ 5.000 por mês em 2027 fica 100% livre de impostos?',
    a: 'Não necessariamente. A isenção de até R$ 5.000,00/mês (Lei nº 15.270/2025) zera apenas o Imposto de Renda Pessoa Física (IRPF), que incide sobre a renda. Se você atua como autônomo em profissão vedada ao MEI (como programador, designer, advogado ou psicólogo) e permanece no CPF, ainda há incidência de INSS e dos novos tributos sobre o consumo (IBS e CBS) sobre a receita bruta.',
  },
  {
    q: 'Qual a diferença prática entre Nanoempreendedor e MEI?',
    a: 'O Nanoempreendedor é uma pessoa física (sem CNPJ) que exerce atividade permitida no MEI e fatura estritamente menos de R$ 55.000,00 por ano em 2027 (50% do teto MEI de R$ 110.000,00). Ele fica dispensado de pagar IBS e CBS. Já o MEI possui CNPJ, pode faturar até R$ 110.000,00/ano e paga um DAS fixo mensal estimado entre R$ 88,15 e R$ 93,15 (que já inclui INSS de 5% do salário mínimo e ISS/ICMS).',
  },
  {
    q: 'Programadores, designers, advogados e médicos podem ser Nanoempreendedores?',
    a: 'Não. Pela regra da LC nº 214/2025, o enquadramento como Nanoempreendedor exige que a atividade seja permitida no regime do MEI. Profissões intelectuais ou regulamentadas por conselho ficam vedadas tanto ao MEI quanto ao Nanoempreendedor — por isso, na pessoa física, acabam sujeitas a IBS e CBS.',
  },
  {
    q: 'Por que o simulador oferece as opções "Transição 2027 (10,5%)" e "Alíquota Cheia (28%)"?',
    a: 'Em 2027 começa a cobrança efetiva da CBS (alíquota de referência de 10,5% fixada pela Resolução SF nº 61/2026, ajustada para 10,4% no ano de transição) somada ao IBS inicial de 0,1%, totalizando 10,5%. Já o cenário de 28% permite visualizar o impacto estimado após o término completo da transição do sistema tributário, ajudando você a planejar o médio prazo.',
  },
  {
    q: 'Como funcionam os redutores de 30% e 60% da LC nº 214/2025?',
    a: 'Profissões intelectuais fiscalizadas por conselho listadas no Art. 127 da LC nº 214/2025 (como advogados, contadores, engenheiros e arquitetos) têm redução de 30% na alíquota de IBS e CBS — pagando 70% da alíquota padrão. Já serviços de saúde humana do Anexo III (médicos, dentistas, psicólogos, fisioterapeutas, nutricionistas e fonoaudiólogos) têm redução de 60%, pagando 40% da alíquota padrão.',
  },
  {
    q: 'Qual é o limite de faturamento do MEI em 2027 e o que acontece se eu ultrapassar?',
    a: 'Com a atualização da LC nº 238/2026, o teto anual do MEI passa para R$ 110.000,00 em 2027 (média de R$ 9.166,67 por mês). Se o faturamento ultrapassar esse limite, a empresa precisa ser desenquadrada para Microempresa (ME), avaliando Simples Nacional ou Lucro Presumido com apoio de um contador.',
  },
  {
    q: 'O MEI precisa pagar Imposto de Renda Pessoa Física (IRPF)?',
    a: 'Depende do lucro tributável. Uma parcela da receita bruta do MEI é legalmente isenta (8% para comércio/indústria, 16% para transporte de passageiros e 32% para serviços). Apenas o que sobrar após descontar despesas comprovadas e essa parcela isenta entra como rendimento tributável na pessoa física — e ainda conta com a faixa de isenção de até R$ 5.000,00/mês.',
  },
  {
    q: 'Os resultados do simulador substituem o atendimento de um contador?',
    a: 'Não. O simulador é uma ferramenta educacional e estimativa que aplica as normas públicas conhecidas até dezembro de 2026 (incluindo projeções orçamentárias para salário mínimo e teto do INSS de 2027). Casos específicos — como múltiplos rendimentos, Fator R, sociedade profissional ou créditos de IVA — devem ser analisados por um contador registrado no CRC.',
  },
];

export function HomeEditorialSection({
  onNavigate,
}: HomeEditorialSectionProps) {
  return (
    <section
      className="editorial-section"
      aria-labelledby="entenda-2027-heading"
    >
      <article className="card editorial-card">
        <div className="editorial-card__header">
          <span className="editorial-eyebrow">Educação Tributária</span>
          <h2 id="entenda-2027-heading" className="section-title">
            Por que a isenção de IRPF até R$ 5.000 não zera os impostos de todo
            autônomo em 2027?
          </h2>
          <p className="editorial-lead">
            A mudança tributária brasileira de 2027 trouxe duas frentes ao
            mesmo tempo — e misturar as duas é o erro mais comum de quem tenta
            fazer a conta de cabeça.
          </p>
        </div>

        <div className="editorial-grid">
          <div className="editorial-block">
            <h3>1. Imposto sobre a renda vs. consumo</h3>
            <p>
              A ampliação da isenção até <strong>R$ 5.000,00/mês</strong> (Lei
              nº 15.270/2025) alcança apenas o <strong>IRPF</strong>, medido
              pelo que você ganha depois de despesas. Já a{' '}
              <strong>CBS</strong> e o <strong>IBS</strong> (LC nº 214/2025)
              incidem sobre o que você vende ou fatura — a receita bruta. Por
              isso, é totalmente possível zerar o IRPF e ainda ter guia de
              tributo sobre consumo no CPF.
            </p>
          </div>

          <div className="editorial-block">
            <h3>2. A trava de atividade do Nanoempreendedor</h3>
            <p>
              Muita gente leu que “quem fatura abaixo de R$ 55.000/ano não paga
              IBS nem CBS”. Na prática, essa não incidência vale exclusivamente
              para o <strong>Nanoempreendedor</strong> — e a lei exige que a
              profissão seja <strong>permitida no MEI</strong>. Trabalhadores
              intelectuais e regulamentados não entram nessa regra se
              continuarem atuando no CPF.
            </p>
          </div>

          <div className="editorial-block">
            <h3>3. Planejar antes de 2027 economiza dinheiro</h3>
            <p>
              Se a sua profissão permite MEI, o custo fixo mensal do DAS costuma
              vencer com folga o CPF tradicional e até o Nanoempreendedor,
              principalmente pela economia no INSS (com a ressalva de que o DAS
              de 5% aposenta por idade no piso). Se for vedada ao MEI, comparar
              o CPF com uma <strong>ME no Simples Nacional</strong> (incluindo
              Fator R) costuma ser o próximo passo mais inteligente.
            </p>
          </div>
        </div>

        <div className="editorial-cta">
          <a
            href={ROUTE_PATHS.guia}
            className="btn btn--secondary"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('guia');
            }}
          >
            <BookOpenIcon />
            <span>Ler o Guia Completo da Reforma Tributária 2027</span>
          </a>
        </div>
      </article>

      <section className="card articles-section" aria-labelledby="artigos-heading">
        <div className="editorial-card__header">
          <span className="editorial-eyebrow">Aprofunde seu conhecimento</span>
          <h2 id="artigos-heading" className="section-title">
            Artigos em destaque sobre 2027
          </h2>
        </div>
        <div className="articles-grid">
          <article className="article-card">
            <h3>Nanoempreendedor em 2027</h3>
            <p>
              Regras da LC nº 214/2025, trava de CNAE do MEI, diferença entre R$
              54.999,99 e R$ 55.000,00 e impacto no INSS.
            </p>
            <a
              href={ROUTE_PATHS['artigo-nano']}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('artigo-nano');
              }}
            >
              Ler artigo completo →
            </a>
          </article>

          <article className="article-card">
            <h3>IRPF até R$ 5.000 vs. IBS e CBS</h3>
            <p>
              Tabela faixa a faixa mostrando por que a isenção de renda não
              elimina os tributos sobre consumo para autônomos.
            </p>
            <a
              href={ROUTE_PATHS['artigo-irpf']}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('artigo-irpf');
              }}
            >
              Ler artigo completo →
            </a>
          </article>

          <article className="article-card">
            <h3>MEI em 2027 e profissões vedadas</h3>
            <p>
              Evolução do teto até R$ 110 mil, composição do DAS, parcela isenta
              no IRPF e alternativas para TI, saúde e intelectuais.
            </p>
            <a
              href={ROUTE_PATHS['artigo-mei']}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('artigo-mei');
              }}
            >
              Ler artigo completo →
            </a>
          </article>
        </div>
      </section>

      <section className="card faq-card" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="section-title">
          Perguntas Frequentes sobre 2027
        </h2>
        <div className="faq-list">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} className="faq-item">
              <summary className="faq-item__question">{item.q}</summary>
              <div className="faq-item__answer">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>
    </section>
  );
}
