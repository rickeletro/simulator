import { SITE_CONFIG } from '../config/site';
import { ROUTE_PATHS, type RouteId } from '../routes';

interface TermsPageProps {
  readonly onNavigate: (route: RouteId) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <div className="container page-wrap">
      <article className="card page-article">
        <header className="page-article__header">
          <span className="editorial-eyebrow">
            Legal · Atualizado em {SITE_CONFIG.lastUpdatedDisplay}
          </span>
          <h1 className="page-article__title">Termos de Uso</h1>
          <p className="page-article__lead">
            Ao utilizar o <strong>Simulador Tributário 2027</strong>, você
            concorda com as condições descritas abaixo.
          </p>
        </header>

        <section className="article-section">
          <h2>1. Finalidade educacional e estimativa</h2>
          <p>
            Os cálculos, textos, tabelas e gráficos disponíveis neste site têm
            caráter exclusivamente informativo e educacional. Eles utilizam
            normas conhecidas até 22/12/2026 e projeções orçamentárias (como o
            salário mínimo e teto do INSS estimados para 2027).
          </p>
        </section>

        <section className="article-section">
          <h2>2. Limitação de responsabilidade</h2>
          <p>
            As simulações não substituem parecer contábil, fiscal ou jurídico
            emitido por profissional habilitado (CRC/OAB). Os mantenedores deste
            site não se responsabilizam por decisões financeiras, tributárias,
            enquadramentos de CNAE ou declarações oficiais realizadas com base
            apenas nas estimativas exibidas.
          </p>
        </section>

        <section className="article-section">
          <h2>3. Propriedade intelectual</h2>
          <p>
            Os textos editoriais originais, a interface, a organização do guia
            educacional e o código da aplicação pertencem aos autores do
            projeto. É permitido citar trechos para fins educacionais desde que
            com atribuição de fonte e link para a página original.
          </p>
        </section>

        <section className="article-section">
          <h2>4. Alterações e contato</h2>
          <p>
            Estes termos e os parâmetros tributários podem ser atualizados a
            qualquer momento para refletir novas leis, resoluções ou decretos.
            Para dúvidas ou comunicações, acesse nossa{' '}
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
