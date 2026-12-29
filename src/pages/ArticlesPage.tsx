import { AdSlot } from '../components/AdSlot';
import { CalculatorIcon } from '../components/Icons';
import { ADSENSE_CONFIG } from '../config/adsense';
import { SITE_CONFIG } from '../config/site';
import { ROUTE_PATHS, type RouteId } from '../routes';

interface ArticlePageProps {
  readonly onNavigate: (route: RouteId) => void;
}

function ArticleNavLink({
  route,
  label,
  onNavigate,
  className,
  children,
}: {
  readonly route: RouteId;
  readonly label?: string;
  readonly onNavigate: (route: RouteId) => void;
  readonly className?: string;
  readonly children?: React.ReactNode;
}) {
  return (
    <a
      href={ROUTE_PATHS[route]}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(route);
      }}
    >
      {children ?? label}
    </a>
  );
}

export function NanoArticlePage({ onNavigate }: ArticlePageProps) {
  return (
    <div className="container page-wrap">
      <article className="card page-article">
        <nav aria-label="Breadcrumb" className="breadcrumbs">
          <ol>
            <li>
              <ArticleNavLink route="home" label="Simulador" onNavigate={onNavigate} />
            </li>
            <li>
              <ArticleNavLink route="guia" label="Guia 2027" onNavigate={onNavigate} />
            </li>
            <li aria-current="page">Nanoempreendedor em 2027</li>
          </ol>
        </nav>

        <header className="page-article__header">
          <span className="editorial-eyebrow">
            Artigo · Atualizado em {SITE_CONFIG.lastUpdatedDisplay}
          </span>
          <h1 className="page-article__title">
            Nanoempreendedor em 2027: regras, limite de R$ 55 mil e quem realmente tem direito
          </h1>
          <p className="page-article__lead">
            Entenda como funciona a figura do Nanoempreendedor criada pela LC nº 214/2025,
            por que o limite de 2027 exige receita estritamente abaixo de R$ 55.000/ano e qual
            é o detalhe do CNAE que mais pega autônomos de surpresa.
          </p>
        </header>

        <section className="article-section">
          <h2>O que é o Nanoempreendedor na Reforma Tributária?</h2>
          <p>
            A Lei Complementar nº 214/2025 criou a figura jurídica do{' '}
            <strong>Nanoempreendedor</strong> para desonerar trabalhadores por conta própria de
            menor porte que atuam diretamente no CPF, sem CNPJ do MEI. Quem se enquadra nessa
            categoria fica classificado como <strong>não contribuinte de IBS e CBS</strong>,
            evitando a burocracia da apuração do novo IVA Dual sobre cada venda ou serviço.
          </p>
          <p>
            Com a aprovação da LC nº 238/2026 elevando o teto do MEI de R$ 81.000 para{' '}
            <strong>R$ 110.000,00 em 2027</strong>, o teto do Nanoempreendedor (sempre metade
            do teto do MEI) passou de R$ 40.500 para <strong>menos de R$ 55.000,00/ano</strong>{' '}
            — média mensal aproximada de <strong>R$ 4.583,33</strong>.
          </p>
        </section>

        <section className="article-section">
          <h2>Atenção à borda exata do limite: R$ 54.999,99 vs. R$ 55.000,00</h2>
          <p>
            A redação legal usa a expressão <strong>&ldquo;receita bruta inferior a 50% do limite do MEI&rdquo;</strong>.
            Na prática:
          </p>
          <ul>
            <li>
              <strong>Faturou R$ 54.999,99 no ano:</strong> ainda cumpre o critério de
              receita do Nanoempreendedor (desde que a atividade seja permitida no MEI).
            </li>
            <li>
              <strong>Faturou R$ 55.000,00 no ano:</strong> já ultrapassa o teto e perde a
              isenção de IBS/CBS na pessoa física.
            </li>
            <li>
              <strong>Zona de alerta (80% = R$ 44.000,00/ano):</strong> a partir desse nível,
              vale simular imediatamente a migração para o MEI para não ser pego de surpresa
              em dezembro.
            </li>
          </ul>
        </section>

        <AdSlot slotId={ADSENSE_CONFIG.slots.inContent} format="horizontal" />

        <section className="article-section">
          <h2>A trava do CNAE: quem pode e quem fica de fora</h2>
          <p>
            Um erro frequente é achar que qualquer profissional autônomo faturando menos de R$ 55
            mil/ano é Nanoempreendedor. <strong>Não é.</strong> A regra exige que a atividade
            exercida conste na lista de ocupações permitidas ao MEI (Resolução CGSN nº 140).
          </p>
          <div className="table-wrap">
            <table className="data-table">
              <caption>Comparativo rápido: CPF Comum vs. Nanoempreendedor vs. MEI (2027)</caption>
              <thead>
                <tr>
                  <th scope="col">Critério</th>
                  <th scope="col">CPF Comum</th>
                  <th scope="col">Nanoempreendedor</th>
                  <th scope="col">MEI</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Exige CNPJ</th>
                  <td>Não</td>
                  <td>Não</td>
                  <td>Sim</td>
                </tr>
                <tr>
                  <th scope="row">Teto anual (2027)</th>
                  <td>Sem teto</td>
                  <td>&lt; R$ 55.000,00</td>
                  <td>≤ R$ 110.000,00</td>
                </tr>
                <tr>
                  <th scope="row">Exige CNAE permitido no MEI</th>
                  <td>Não</td>
                  <td>Sim (obrigatório)</td>
                  <td>Sim (obrigatório)</td>
                </tr>
                <tr>
                  <th scope="row">Paga IBS e CBS por fora</th>
                  <td>Sim</td>
                  <td>Não (isento)</td>
                  <td>Não (fixo no DAS)</td>
                </tr>
                <tr>
                  <th scope="row">INSS mensal</th>
                  <td>11% (piso) ou 20%</td>
                  <td>11% (piso) ou 20%</td>
                  <td>5% do SM (no DAS)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Exemplos de atividades <strong>elegíveis</strong> (abaixo de R$ 55 mil/ano):
            eletricista, encanador, cabeleireiro, manicure, diarista, confeiteiro, marmiteiro,
            comerciante de vestuário e motorista de aplicativo (observadas regras específicas de
            base de cálculo da plataforma). Exemplos <strong>vedados</strong>: programador,
            designer gráfico, social media, advogado, contador, engenheiro, médico e psicólogo.
          </p>
        </section>

        <section className="article-section">
          <h2>E o INSS de quem é Nanoempreendedor: 11% ou 20%?</h2>
          <p>
            Mesmo isento de IBS/CBS e de IRPF (até R$ 5.000/mês), o Nanoempreendedor mantém a
            obrigação previdenciária como contribuinte individual:
          </p>
          <ul>
            <li>
              <strong>Plano Simplificado (11%):</strong> calculado sobre o salário mínimo
              projetado de R$ 1.743,00 (= <strong>R$ 191,73/mês</strong>). Garante aposentadoria
              por idade no piso e não é dedutível na base do IRPF.
            </li>
            <li>
              <strong>Plano Normal (20%):</strong> incide sobre a renda entre o piso e o teto
              do INSS (mínimo de <strong>R$ 348,60/mês</strong> em 2027). Permite aposentadoria
              por tempo de contribuição e valor maior, além de ser dedutível no IRPF.
            </li>
          </ul>
          <p>
            Por causa dessa diferença, para quem pode abrir MEI e tem foco em reduzir custo
            imediato de caixa, o DAS fixo mensal do MEI (cerca de R$ 88,15 a R$ 93,15/mês) costuma
            ser financeiramente mais barato — sempre ponderando o benefício previdenciário.
          </p>
        </section>

        <aside className="related-articles" aria-label="Leia também">
          <h2>Leia também</h2>
          <ul>
            <li>
              <ArticleNavLink
                route="artigo-irpf"
                label="Isenção de IRPF até R$ 5.000 vs. IBS e CBS em 2027"
                onNavigate={onNavigate}
              />
            </li>
            <li>
              <ArticleNavLink
                route="artigo-mei"
                label="MEI em 2027: novo teto de R$ 110 mil e profissões vedadas"
                onNavigate={onNavigate}
              />
            </li>
            <li>
              <ArticleNavLink
                route="guia"
                label="Guia completo da Reforma Tributária 2027"
                onNavigate={onNavigate}
              />
            </li>
          </ul>
        </aside>

        <div className="article-cta-box">
          <h2>Quer testar se você se enquadra como Nanoempreendedor?</h2>
          <p>
            Selecione sua profissão no simulador e veja instantaneamente se o Nanoempreendedor,
            o MEI ou o CPF gera a menor carga anual em 2027.
          </p>
          <ArticleNavLink
            route="home"
            className="btn btn--primary btn--lg"
            onNavigate={onNavigate}
          >
            <CalculatorIcon />
            <span>Simular meu cenário agora</span>
          </ArticleNavLink>
        </div>
      </article>
    </div>
  );
}

export function IrpfIbsCbsArticlePage({ onNavigate }: ArticlePageProps) {
  return (
    <div className="container page-wrap">
      <article className="card page-article">
        <nav aria-label="Breadcrumb" className="breadcrumbs">
          <ol>
            <li>
              <ArticleNavLink route="home" label="Simulador" onNavigate={onNavigate} />
            </li>
            <li>
              <ArticleNavLink route="guia" label="Guia 2027" onNavigate={onNavigate} />
            </li>
            <li aria-current="page">IRPF até R$ 5.000 vs. IBS/CBS</li>
          </ol>
        </nav>

        <header className="page-article__header">
          <span className="editorial-eyebrow">
            Artigo · Atualizado em {SITE_CONFIG.lastUpdatedDisplay}
          </span>
          <h1 className="page-article__title">
            Isenção de IRPF até R$ 5.000 vs. IBS e CBS em 2027: entenda por que a conta não zera
          </h1>
          <p className="page-article__lead">
            Muitos trabalhadores acreditam que ganhar até R$ 5.000/mês elimina qualquer imposto
            em 2027. Veja, com tabela comparativa faixa a faixa, como a separação entre renda e
            consumo funciona na prática.
          </p>
        </header>

        <section className="article-section">
          <h2>Dois fatos geradores completamente diferentes</h2>
          <p>
            A principal mudança de mentalidade para 2027 é entender que existem duas cobranças
            independentes para quem presta serviços ou vende produtos como pessoa física:
          </p>
          <ul>
            <li>
              <strong>IRPF (Imposto de Renda Pessoa Física):</strong> tributa o que você{' '}
              <em>ganha</em> (rendimento líquido após despesas dedutíveis). É aqui que entra a
              isenção até <strong>R$ 5.000,00/mês</strong> da Lei nº 15.270/2025.
            </li>
            <li>
              <strong>IBS e CBS (IVA Dual):</strong> tributam o que você <em>fatura</em>{' '}
              (receita bruta de bens e serviços), conforme a LC nº 214/2025. Eles não dependem
              da tabela do IRPF e atingem autônomos que não são MEI nem Nanoempreendedor.
            </li>
          </ul>
        </section>

        <section className="article-section">
          <h2>Como funciona a faixa de transição do IRPF (R$ 5.000,01 a R$ 7.350,00)</h2>
          <p>
            Para evitar um degrau brusco de cobrança ao ultrapassar R$ 5.000,00, a Lei nº
            15.270/2025 aplicou um redutor linear decrescente:{' '}
            <code>Redução = R$ 978,62 − (0,133145 × rendimento mensal)</code>. Abaixo você vê
            o efeito combinado de IRPF + IBS/CBS (sem despesas dedutíveis, atividade sem redutor
            setorial, alíquota padrão de 10,5% em 2027):
          </p>
          <div className="table-wrap">
            <table className="data-table">
              <caption>Exemplo mensal no CPF comum (vedado ao MEI, sem redutor setorial)</caption>
              <thead>
                <tr>
                  <th scope="col">Receita mensal</th>
                  <th scope="col">Status IRPF</th>
                  <th scope="col">IBS/CBS 2027 (10,5%)</th>
                  <th scope="col">IBS/CBS Cheio (28%)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">R$ 4.000,00</th>
                  <td>Isento (R$ 0,00)</td>
                  <td>R$ 420,00/mês</td>
                  <td>R$ 1.120,00/mês</td>
                </tr>
                <tr>
                  <th scope="row">R$ 5.000,00</th>
                  <td>Isento (R$ 0,00)</td>
                  <td>R$ 525,00/mês</td>
                  <td>R$ 1.400,00/mês</td>
                </tr>
                <tr>
                  <th scope="row">R$ 6.000,00</th>
                  <td>Transição (redutor parcial)</td>
                  <td>R$ 630,00/mês</td>
                  <td>R$ 1.680,00/mês</td>
                </tr>
                <tr>
                  <th scope="row">R$ 7.350,00</th>
                  <td>Tabela cheia (redutor zero)</td>
                  <td>R$ 771,75/mês</td>
                  <td>R$ 2.058,00/mês</td>
                </tr>
                <tr>
                  <th scope="row">R$ 10.000,00</th>
                  <td>Tabela cheia (até 27,5%)</td>
                  <td>R$ 1.050,00/mês</td>
                  <td>R$ 2.800,00/mês</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Nota importante: os valores acima não consideram o INSS de contribuinte individual
            (11% ou 20%), que também entra no desembolso mensal da pessoa física.
          </p>
        </section>

        <AdSlot slotId={ADSENSE_CONFIG.slots.inContent} format="horizontal" />

        <section className="article-section">
          <h2>Despesas dedutíveis (Livro-Caixa) reduzem IBS e CBS?</h2>
          <p>
            Em regra, despesas operacionais escrituradas no <strong>Livro-Caixa</strong> (como
            aluguel do consultório, energia e materiais de consumo comprovados) abatem a base de
            cálculo do <strong>IRPF</strong>, podendo inclusive levar sua renda tributável de
            volta à faixa de isenção até R$ 5.000/mês.
          </p>
          <p>
            Já no caso do IBS e da CBS, o imposto é apurado sobre a operação faturada (com
            eventual aproveitamento de créditos de insumos tributados no regime não cumulativo,
            conforme regulamentação específica — diferente de simplesmente subtrair despesas do
            Livro-Caixa). Por isso, manter uma contabilidade organizada fará ainda mais diferença
            a partir de 2027.
          </p>
        </section>

        <aside className="related-articles" aria-label="Leia também">
          <h2>Leia também</h2>
          <ul>
            <li>
              <ArticleNavLink
                route="artigo-nano"
                label="Nanoempreendedor em 2027: regras e limite de R$ 55 mil"
                onNavigate={onNavigate}
              />
            </li>
            <li>
              <ArticleNavLink
                route="artigo-mei"
                label="MEI em 2027: novo teto de R$ 110 mil e profissões vedadas"
                onNavigate={onNavigate}
              />
            </li>
            <li>
              <ArticleNavLink
                route="guia"
                label="Guia completo da Reforma Tributária 2027"
                onNavigate={onNavigate}
              />
            </li>
          </ul>
        </aside>

        <div className="article-cta-box">
          <h2>Simule suas despesas e veja o impacto real no seu bolso</h2>
          <p>
            Informe seu faturamento bruto e despesas dedutíveis para comparar lado a lado o
            cenário de transição (10,5%) e a alíquota cheia estimada (28%).
          </p>
          <ArticleNavLink
            route="home"
            className="btn btn--primary btn--lg"
            onNavigate={onNavigate}
          >
            <CalculatorIcon />
            <span>Abrir o Simulador 2027</span>
          </ArticleNavLink>
        </div>
      </article>
    </div>
  );
}

export function Mei2027ArticlePage({ onNavigate }: ArticlePageProps) {
  return (
    <div className="container page-wrap">
      <article className="card page-article">
        <nav aria-label="Breadcrumb" className="breadcrumbs">
          <ol>
            <li>
              <ArticleNavLink route="home" label="Simulador" onNavigate={onNavigate} />
            </li>
            <li>
              <ArticleNavLink route="guia" label="Guia 2027" onNavigate={onNavigate} />
            </li>
            <li aria-current="page">MEI em 2027</li>
          </ol>
        </nav>

        <header className="page-article__header">
          <span className="editorial-eyebrow">
            Artigo · Atualizado em {SITE_CONFIG.lastUpdatedDisplay}
          </span>
          <h1 className="page-article__title">
            MEI em 2027: novo teto de R$ 110 mil, DAS estimado e caminhos para profissões vedadas
          </h1>
          <p className="page-article__lead">
            Confira o cronograma de atualização do teto do MEI pela LC nº 238/2026, quanto custa
            o DAS mensal em 2027, como calcular a parcela isenta de IRPF e o que fazer se sua
            profissão não puder abrir MEI.
          </p>
        </header>

        <section className="article-section">
          <h2>Evolução do teto anual do MEI (2026–2028)</h2>
          <p>
            A Lei Complementar nº 238/2026 atualizou os limites de faturamento do
            Microempreendedor Individual em degraus anuais, refletindo diretamente também no
            limite do Nanoempreendedor (50% do teto):
          </p>
          <div className="table-wrap">
            <table className="data-table">
              <caption>Tetos anuais de MEI e Nanoempreendedor</caption>
              <thead>
                <tr>
                  <th scope="col">Ano</th>
                  <th scope="col">Teto MEI (anual)</th>
                  <th scope="col">Média mensal MEI</th>
                  <th scope="col">Teto Nanoempreendedor</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">2026</th>
                  <td>R$ 81.000,00</td>
                  <td>R$ 6.750,00</td>
                  <td>&lt; R$ 40.500,00</td>
                </tr>
                <tr>
                  <th scope="row">2027</th>
                  <td>R$ 110.000,00</td>
                  <td>R$ 9.166,67</td>
                  <td>&lt; R$ 55.000,00</td>
                </tr>
                <tr>
                  <th scope="row">2028 (previsto)</th>
                  <td>R$ 140.000,00</td>
                  <td>R$ 11.666,67</td>
                  <td>&lt; R$ 70.000,00</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            O MEI permanece protegido contra a cobrança por fora de IBS e CBS sobre cada nota
            fiscal, concentrando sua obrigação na guia mensal fixa (DAS).
          </p>
        </section>

        <section className="article-section">
          <h2>Quanto custa o DAS do MEI em 2027 e como fica o IRPF?</h2>
          <p>
            Considerando o salário mínimo projetado de <strong>R$ 1.743,00</strong> na LOA 2027
            (sujeito à confirmação por decreto anual), a parcela de 5% de INSS corresponde a{' '}
            <strong>R$ 87,15/mês</strong>:
          </p>
          <ul>
            <li>
              <strong>Comércio e Indústria:</strong> R$ 87,15 + R$ 1,00 (ICMS) ={' '}
              <strong>R$ 88,15/mês</strong>.
            </li>
            <li>
              <strong>Serviços e Transporte de Passageiros:</strong> R$ 87,15 + R$ 5,00 (ISS) ={' '}
              <strong>R$ 92,15/mês</strong>.
            </li>
            <li>
              <strong>Comércio e Serviços simultâneos:</strong> R$ 87,15 + R$ 1,00 + R$ 5,00 ={' '}
              <strong>R$ 93,15/mês</strong>.
            </li>
          </ul>
          <p>
            Já na declaração de <strong>IRPF do titular</strong>, uma parte da receita bruta é
            presumida como lucro isento: <strong>8%</strong> (comércio/indústria/misto),{' '}
            <strong>16%</strong> (transporte de passageiros) ou <strong>32%</strong> (serviços).
            Por exemplo, um MEI de serviços que fatura R$ 96.000/ano sem despesas comprovadas tem
            R$ 30.720 de parcela isenta e R$ 65.280 tributáveis (~R$ 5.440/mês) — entrando apenas
            com o excedente na faixa de transição do IRPF.
          </p>
        </section>

        <AdSlot slotId={ADSENSE_CONFIG.slots.inContent} format="horizontal" />

        <section className="article-section">
          <h2>Profissões vedadas ao MEI: o que fazer em 2027?</h2>
          <p>
            Profissionais de <strong>tecnologia (programadores, analistas de dados)</strong>,{' '}
            <strong>design gráfico e UX/UI</strong>, <strong>marketing digital</strong> e
            profissões regulamentadas (<strong>advogados, contadores, engenheiros, arquitetos,
            médicos, dentistas, psicólogos</strong>) não podem optar pelo MEI nem pelo
            Nanoempreendedor. Nesses casos, existem três caminhos usuais para avaliar com um
            contador registrado no CRC:
          </p>
          <ul>
            <li>
              <strong>Permanecer no CPF:</strong> viável apenas em receitas eventuais ou baixas;
              com IBS/CBS sobre a receita bruta (mesmo com redutor de 30% ou 60% previsto na LC
              nº 214/2025), o custo total tende a subir rapidamente.
            </li>
            <li>
              <strong>Abrir ME no Simples Nacional (Fator R):</strong> quando a folha/pró-labore
              atinge ao menos 28% do faturamento, diversas atividades intelectuais e de TI podem
              sair do Anexo V (15,5%) para o Anexo III (6% inicial), gerando grande economia.
            </li>
            <li>
              <strong>Avaliar Lucro Presumido:</strong> pode compensar para faturamentos mais
              altos ou clínicas com folha enxuta e despesas específicas.
            </li>
          </ul>
        </section>

        <aside className="related-articles" aria-label="Leia também">
          <h2>Leia também</h2>
          <ul>
            <li>
              <ArticleNavLink
                route="artigo-nano"
                label="Nanoempreendedor em 2027: regras e limite de R$ 55 mil"
                onNavigate={onNavigate}
              />
            </li>
            <li>
              <ArticleNavLink
                route="artigo-irpf"
                label="Isenção de IRPF até R$ 5.000 vs. IBS e CBS em 2027"
                onNavigate={onNavigate}
              />
            </li>
            <li>
              <ArticleNavLink
                route="guia"
                label="Guia completo da Reforma Tributária 2027"
                onNavigate={onNavigate}
              />
            </li>
          </ul>
        </aside>

        <div className="article-cta-box">
          <h2>Consulte o enquadramento exato da sua profissão</h2>
          <p>
            Nosso catálogo reúne 44 profissões e CNAEs com marcação de elegibilidade ao MEI e
            redutores setoriais da LC nº 214/2025.
          </p>
          <ArticleNavLink
            route="home"
            className="btn btn--primary btn--lg"
            onNavigate={onNavigate}
          >
            <CalculatorIcon />
            <span>Comparar no Simulador 2027</span>
          </ArticleNavLink>
        </div>
      </article>
    </div>
  );
}
