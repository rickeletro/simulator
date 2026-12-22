import { ROUTE_PATHS, type RouteId } from '../hooks/useHashRoute';

interface AboutPageProps {
  readonly onNavigate: (route: RouteId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="container page-wrap">
      <article className="card page-article">
        <header className="page-article__header">
          <span className="editorial-eyebrow">Institucional</span>
          <h1 className="page-article__title">Sobre o Simulador Tributário 2027</h1>
          <p className="page-article__lead">
            Uma ferramenta independente, gratuita e transparente criada para
            ajudar trabalhadores autônomos, freelancers e microempreendedores
            brasileiros a entenderem o impacto real das mudanças fiscais de 2027.
          </p>
        </header>

        <section className="article-section">
          <h2>Nossa missão</h2>
          <p>
            A Reforma Tributária sobre o consumo (IBS e CBS) e a nova faixa de
            isenção do IRPF até R$ 5.000,00 trouxeram dúvidas legítimas para
            milhões de profissionais. O <strong>Simulador Tributário 2027</strong>{' '}
            nasceu com um objetivo claro: transformar textos legais extensos em
            comparativos visuais rápidos, precisos e compreensíveis sem exigir
            conhecimento técnico de contabilidade.
          </p>
        </section>

        <section className="article-section">
          <h2>Como garantimos qualidade e transparência nos cálculos</h2>
          <ul>
            <li>
              <strong>Motor de cálculo desacoplado e testado:</strong> todas as
              fórmulas rodam localmente no seu navegador com bateria automatizada
              de testes unitários e validação de bordas (limites exatos de R$
              5.000, R$ 55.000 e R$ 110.000).
            </li>
            <li>
              <strong>Separação correta dos fatos geradores:</strong> nunca
              misturamos a base do imposto de renda (lucro/rendimento) com a
              base dos impostos sobre consumo (faturamento bruto).
            </li>
            <li>
              <strong>Fontes oficiais datadas:</strong> cada parâmetro utilizado
              no simulador referencia a legislação correspondente, com revisão
              registrada em <strong>22/12/2026</strong>:
              <ul>
                <li>Lei nº 15.270/2025 (isenção e faixa de transição do IRPF);</li>
                <li>Lei Complementar nº 214/2025 (IBS, CBS, Nanoempreendedor e redutores de 30% e 60%);</li>
                <li>Lei Complementar nº 238/2026 (novo teto do MEI para 2027);</li>
                <li>Resolução do Senado Federal nº 61/2026 (alíquota de referência da CBS);</li>
                <li>Receita Federal do Brasil e projeções orçamentárias da LOA 2027.</li>
              </ul>
            </li>
          </ul>
        </section>

        <section className="article-section">
          <h2>Como o projeto se mantém gratuito</h2>
          <p>
            Para manter o simulador e o guia educacional gratuitos e atualizados
            a cada mudança normativa ou decreto do salário mínimo, exibimos
            anúncios discretos através do <strong>Google AdSense</strong>. A
            publicidade não influencia as fórmulas, a ordem dos regimes ou a
            recomendação exibida ao usuário.
          </p>
        </section>

        <section className="article-section">
          <h2>Importante: caráter educacional</h2>
          <p>
            Este site não é um escritório de contabilidade nem presta consultoria
            tributária ou jurídica individualizada. Os valores apresentados são
            estimativas educacionais baseadas na legislação pública disponível.
            Antes de abrir, alterar ou encerrar um CNPJ, consulte sempre um
            contador devidamente registrado no Conselho Regional de Contabilidade
            (CRC).
          </p>
          <p>
            Encontrou algum erro, deseja sugerir uma nova profissão/CNAE ou
            falar sobre parcerias? Acesse nossa{' '}
            <a
              href={ROUTE_PATHS.contato}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contato');
              }}
            >
              página de Contato
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
