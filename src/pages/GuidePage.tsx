import { AdSlot } from '../components/AdSlot';
import { ADSENSE_CONFIG } from '../config/adsense';
import { ROUTE_PATHS, type RouteId } from '../hooks/useHashRoute';
import { CalculatorIcon } from '../components/Icons';

interface GuidePageProps {
  readonly onNavigate: (route: RouteId) => void;
}

export function GuidePage({ onNavigate }: GuidePageProps) {
  return (
    <div className="container page-wrap">
      <article className="card page-article">
        <header className="page-article__header">
          <span className="editorial-eyebrow">Guia Completo · Atualizado em 22/12/2026</span>
          <h1 className="page-article__title">
            Guia da Reforma Tributária 2027 para Autônomos, Nanoempreendedores e
            MEIs
          </h1>
          <p className="page-article__lead">
            Entenda em linguagem direta como ficam o IRPF, a CBS, o IBS, o
            Nanoempreendedor e o novo teto do MEI em 2027 — com tabelas oficiais
            e três cálculos passo a passo.
          </p>
        </header>

        <nav className="toc-box" aria-label="Neste guia">
          <strong>Neste guia</strong>
          <ol>
            <li><a href="#linha-do-tempo">Linha do tempo e alíquotas (2026–2033)</a></li>
            <li><a href="#irpf-2027">Nova tabela do IRPF e isenção até R$ 5.000</a></li>
            <li><a href="#nanoempreendedor">Nanoempreendedor: quem tem direito</a></li>
            <li><a href="#mei-2027">MEI em 2027: novo teto e composição do DAS</a></li>
            <li><a href="#redutores">Profissões regulamentadas e redutores de 30% e 60%</a></li>
            <li><a href="#exemplos-praticos">3 exemplos numéricos comparados</a></li>
          </ol>
        </nav>

        <section id="linha-do-tempo" className="article-section">
          <h2>1. Linha do tempo e alíquotas de IBS e CBS</h2>
          <p>
            A Lei Complementar nº 214/2025 regulamentou o chamado IVA Dual
            brasileiro: a <strong>CBS</strong> (Contribuição sobre Bens e
            Serviços, federal) e o <strong>IBS</strong> (Imposto sobre Bens e
            Serviços, estadual e municipal). A transição acontece em etapas para
            evitar choques abruptos na economia:
          </p>
          <div className="table-wrap">
            <table className="data-table">
              <caption>Fases de implementação da CBS e do IBS</caption>
              <thead>
                <tr>
                  <th scope="col">Período</th>
                  <th scope="col">CBS</th>
                  <th scope="col">IBS</th>
                  <th scope="col">Soma padrão</th>
                  <th scope="col">O que acontece</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">2026</th>
                  <td>0,9%</td>
                  <td>0,1%</td>
                  <td>1,0%</td>
                  <td>Ano de teste (compensável com PIS/Cofins)</td>
                </tr>
                <tr>
                  <th scope="row">2027</th>
                  <td>10,4%</td>
                  <td>0,1%</td>
                  <td>10,5%</td>
                  <td>Extinção de PIS/Cofins e início efetivo da CBS</td>
                </tr>
                <tr>
                  <th scope="row">2029–2032</th>
                  <td>~10,5%</td>
                  <td>Progressivo</td>
                  <td>Em transição</td>
                  <td>Redução gradual de ICMS e ISS e subida do IBS</td>
                </tr>
                <tr>
                  <th scope="row">Pós-transição</th>
                  <td>~10,5%</td>
                  <td>~17,5%</td>
                  <td>~28,0% (est.)</td>
                  <td>Alíquota cheia estimada (projeções 2026)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            A alíquota de referência de <strong>10,5% para a CBS</strong> foi
            fixada pela Resolução SF nº 61/2026. Pela regra de transição, em
            2027 e 2028 há ajuste de −0,1 ponto percentual para abrir espaço à
            entrada do IBS de 0,1%, resultando na soma prática de{' '}
            <strong>10,4% + 0,1% = 10,5%</strong>.
          </p>
        </section>

        <section id="irpf-2027" className="article-section">
          <h2>2. Nova tabela do IRPF e isenção até R$ 5.000 (Lei nº 15.270/2025)</h2>
          <p>
            A Lei nº 15.270/2025 manteve a estrutura progressiva tradicional da
            Receita Federal e criou um mecanismo de <strong>redutores</strong>{' '}
            que zera o imposto de quem recebe até R$ 5.000,00 mensais e atenua o
            salto tributário para rendimentos entre R$ 5.000,01 e R$ 7.350,00.
          </p>
          <div className="table-wrap">
            <table className="data-table">
              <caption>Tabela progressiva mensal do IRPF/IRRF</caption>
              <thead>
                <tr>
                  <th scope="col">Base de cálculo mensal</th>
                  <th scope="col">Alíquota nominal</th>
                  <th scope="col">Parcela a deduzir</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Até R$ 2.428,80</th>
                  <td>0% (Isento)</td>
                  <td>R$ 0,00</td>
                </tr>
                <tr>
                  <th scope="row">R$ 2.428,81 a R$ 2.826,65</th>
                  <td>7,5%</td>
                  <td>R$ 182,16</td>
                </tr>
                <tr>
                  <th scope="row">R$ 2.826,66 a R$ 3.751,05</th>
                  <td>15,0%</td>
                  <td>R$ 394,16</td>
                </tr>
                <tr>
                  <th scope="row">R$ 3.751,06 a R$ 4.664,68</th>
                  <td>22,5%</td>
                  <td>R$ 675,49</td>
                </tr>
                <tr>
                  <th scope="row">Acima de R$ 4.664,68</th>
                  <td>27,5%</td>
                  <td>R$ 908,73</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Na faixa de transição (rendimentos de R$ 5.000,01 a R$ 7.350,00),
            aplica-se a fórmula linear decrescente:{' '}
            <code>Redução = R$ 978,62 − (0,133145 × rendimento mensal)</code>.
            Acima de R$ 7.350,00/mês, vale integralmente a tabela progressiva
            com desconto simplificado mensal de R$ 607,20 (ou dedução de INSS
            quando maior).
          </p>
        </section>

        <AdSlot slotId={ADSENSE_CONFIG.slots.inContent} format="horizontal" />

        <section id="nanoempreendedor" className="article-section">
          <h2>3. Nanoempreendedor: requisitos cumulativos</h2>
          <p>
            Criado pela LC nº 214/2025 para desonerar trabalhadores de menor
            escala que não querem ou ainda não precisam abrir CNPJ, o{' '}
            <strong>Nanoempreendedor</strong> não é contribuinte de IBS e CBS.
            Porém, três condições precisam ser atendidas ao mesmo tempo:
          </p>
          <ul>
            <li>
              <strong>Atuar como pessoa física</strong> sem inscrição ativa no
              MEI.
            </li>
            <li>
              <strong>Exercer ocupação permitida no MEI</strong> (conforme lista
              oficial da Resolução CGSN nº 140).
            </li>
            <li>
              <strong>Faturar estritamente menos de 50% do teto do MEI</strong>{' '}
              no ano — ou seja, <strong>menos de R$ 55.000,00/ano</strong> em
              2027 (em média R$ 4.583,33/mês). Faturar exatamente R$ 55.000,00 já
              desqualifica o enquadramento.
            </li>
          </ul>
          <p>
            Mesmo isento de IBS e CBS, o Nanoempreendedor continua sujeito às
            regras normais de IRPF (zerado até R$ 5.000/mês) e ao recolhimento
            do INSS como contribuinte individual (11% sobre o mínimo ou 20%
            sobre a renda entre piso e teto).
          </p>
        </section>

        <section id="mei-2027" className="article-section">
          <h2>4. MEI em 2027: teto de R$ 110 mil e DAS fixo</h2>
          <p>
            A Lei Complementar nº 238/2026 elevou o limite anual do MEI de R$
            81.000,00 (2026) para <strong>R$ 110.000,00 em 2027</strong> (com
            previsão de R$ 140.000,00 em 2028). Considerando o salário mínimo
            projetado de <strong>R$ 1.743,00</strong> na LOA 2027 (5% = R$
            87,15), a estimativa mensal do DAS fica assim:
          </p>
          <ul>
            <li>
              <strong>Comércio e Indústria:</strong> R$ 87,15 (INSS) + R$ 1,00
              (ICMS) = <strong>R$ 88,15/mês</strong>.
            </li>
            <li>
              <strong>Serviços e Transporte de Passageiros:</strong> R$ 87,15
              (INSS) + R$ 5,00 (ISS) = <strong>R$ 92,15/mês</strong>.
            </li>
            <li>
              <strong>Comércio e Serviços simultâneos:</strong> R$ 87,15 + R$
              1,00 + R$ 5,00 = <strong>R$ 93,15/mês</strong>.
            </li>
          </ul>
          <p>
            Para fins de IRPF do titular, o MEI mantém as parcelas de lucro
            presumido isento sobre a receita bruta anual: <strong>8%</strong>{' '}
            para comércio/indústria/misto, <strong>16%</strong> para transporte
            de passageiros e <strong>32%</strong> para prestação de serviços.
          </p>
        </section>

        <section id="redutores" className="article-section">
          <h2>5. Profissões regulamentadas e redutores de 30% e 60%</h2>
          <p>
            Como profissões intelectuais e de saúde não podem ser MEI nem
            Nanoempreendedor, a LC nº 214/2025 criou regimes diferenciados para
            aliviar a alíquota do IVA Dual:
          </p>
          <ul>
            <li>
              <strong>Redução de 30% (Art. 127):</strong> advogados, contadores,
              engenheiros, arquitetos, administradores, economistas, educadores
              físicos e demais profissões do rol taxativo fiscalizadas por
              conselho profissional. Na transição de 2027 (10,5%), pagam{' '}
              <strong>7,35%</strong> efetivos.
            </li>
            <li>
              <strong>Redução de 60% (Arts. 128/130 e Anexo III):</strong>{' '}
              serviços de saúde humana — médicos, dentistas, psicólogos,
              fisioterapeutas, nutricionistas e fonoaudiólogos. Na transição de
              2027 (10,5%), pagam <strong>4,2%</strong> efetivos.
            </li>
          </ul>
        </section>

        <section id="exemplos-praticos" className="article-section">
          <h2>6. Três exemplos numéricos comparados (2027)</h2>
          <div className="editorial-grid">
            <div className="editorial-block">
              <h3>Eletricista · R$ 4.000/mês</h3>
              <p>
                Receita anual de R$ 48.000 (permitido no MEI e abaixo de R$ 55
                mil). Fica isento de IRPF em todos os cenários. No CPF comum,
                pagaria cerca de R$ 5.040/ano de IBS/CBS + INSS. Como
                Nanoempreendedor zera IBS/CBS (paga só INSS). Como MEI paga
                apenas ~R$ 1.105,80/ano de DAS fixo (R$ 92,15/mês).
              </p>
            </div>
            <div className="editorial-block">
              <h3>Programador · R$ 4.500/mês</h3>
              <p>
                Receita anual de R$ 54.000, mas atividade vedada ao MEI e ao
                Nanoempreendedor. Embora seja isento de IRPF (abaixo de R$
                5.000/mês), pagará no CPF aproximadamente R$ 5.670/ano de
                IBS/CBS (10,5%) + INSS. Abrir uma ME no Simples Nacional pode
                reduzir o desembolso total.
              </p>
            </div>
            <div className="editorial-block">
              <h3>Psicóloga · R$ 8.000/mês</h3>
              <p>
                Receita anual de R$ 96.000, vedada ao MEI, porém com redutor de
                60% na saúde. Na transição 2027, IBS/CBS cai de 10,5% para 4,2%
                (~R$ 4.032/ano), somando-se ao INSS e ao IRPF da tabela cheia.
                Vale comparar com Simples Nacional (Fator R) ou Lucro Presumido.
              </p>
            </div>
          </div>
        </section>

        <div className="article-cta-box">
          <h2>Quer fazer o cálculo exato para o seu faturamento?</h2>
          <p>
            Volte ao simulador, escolha sua profissão no catálogo de 44 CNAEs e
            compare imediatamente a transição 2027 (10,5%) com a alíquota cheia
            estimada (28%).
          </p>
          <a
            href={ROUTE_PATHS.home}
            className="btn btn--primary btn--lg"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
          >
            <CalculatorIcon />
            <span>Ir para o Simulador Tributário 2027</span>
          </a>
        </div>
      </article>
    </div>
  );
}
