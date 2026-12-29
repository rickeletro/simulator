import { SITE_CONFIG } from '../config/site';
import { ROUTE_PATHS, type RouteId } from '../routes';

interface SiteFooterProps {
  readonly onNavigate: (route: RouteId) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const handleLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: RouteId,
  ) => {
    event.preventDefault();
    onNavigate(target);
  };

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <p className="site-footer__title">Simulador Tributário 2027</p>
          <p className="site-footer__desc">
            Ferramenta gratuita e educacional para comparar CPF Autônomo,
            Nanoempreendedor e MEI diante das regras da Reforma Tributária e da
            faixa de isenção do IRPF até R$ 5.000,00.
          </p>
        </div>

        <nav aria-label="Navegação do rodapé" className="site-footer__col">
          <p className="site-footer__heading">Conteúdo</p>
          <ul>
            <li>
              <a href={ROUTE_PATHS.home} onClick={(e) => handleLink(e, 'home')}>
                Simulador Interativo
              </a>
            </li>
            <li>
              <a href={ROUTE_PATHS.guia} onClick={(e) => handleLink(e, 'guia')}>
                Guia da Reforma 2027
              </a>
            </li>
            <li>
              <a
                href={ROUTE_PATHS['artigo-nano']}
                onClick={(e) => handleLink(e, 'artigo-nano')}
              >
                Nanoempreendedor 2027
              </a>
            </li>
            <li>
              <a
                href={ROUTE_PATHS['artigo-irpf']}
                onClick={(e) => handleLink(e, 'artigo-irpf')}
              >
                IRPF R$ 5.000 vs. IBS/CBS
              </a>
            </li>
            <li>
              <a
                href={ROUTE_PATHS['artigo-mei']}
                onClick={(e) => handleLink(e, 'artigo-mei')}
              >
                MEI R$ 110 mil em 2027
              </a>
            </li>
            <li>
              <a href={ROUTE_PATHS.sobre} onClick={(e) => handleLink(e, 'sobre')}>
                Sobre o Projeto
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Links legais e contato" className="site-footer__col">
          <p className="site-footer__heading">Transparência</p>
          <ul>
            <li>
              <a
                href={ROUTE_PATHS.privacidade}
                onClick={(e) => handleLink(e, 'privacidade')}
              >
                Política de Privacidade
              </a>
            </li>
            <li>
              <a
                href={ROUTE_PATHS.termos}
                onClick={(e) => handleLink(e, 'termos')}
              >
                Termos de Uso
              </a>
            </li>
            <li>
              <a
                href={ROUTE_PATHS.contato}
                onClick={(e) => handleLink(e, 'contato')}
              >
                Contato
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="container site-footer__bottom">
        <p>
          © 2026 {SITE_CONFIG.name} · Dados revisados em{' '}
          {SITE_CONFIG.lastUpdatedDisplay}.
        </p>
        <p>
          Valores estimativos para fins educacionais. Consulte sempre um
          contador registrado no CRC.
        </p>
      </div>
    </footer>
  );
}
