import { useEffect, useId, useState } from 'react';
import { ROUTE_PATHS, type RouteId } from '../hooks/useHashRoute';
import { CalculatorIcon, CloseIcon, MenuIcon } from './Icons';

interface SiteHeaderProps {
  readonly activeRoute: RouteId;
  readonly onNavigate: (route: RouteId) => void;
}

const NAV_ITEMS: readonly { readonly id: RouteId; readonly label: string }[] = [
  { id: 'home', label: 'Simulador' },
  { id: 'guia', label: 'Guia 2027' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'contato', label: 'Contato' },
  { id: 'privacidade', label: 'Privacidade' },
];

export function SiteHeader({ activeRoute, onNavigate }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navId = useId();

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: RouteId,
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a
          href={ROUTE_PATHS.home}
          className="site-brand"
          onClick={(e) => handleLinkClick(e, 'home')}
        >
          <span className="site-brand__icon" aria-hidden="true">
            <CalculatorIcon />
          </span>
          <span className="site-brand__text">
            <strong>Simulador 2027</strong>
            <small>CPF · Nano · MEI</small>
          </span>
        </a>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-controls={navId}
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <nav
          id={navId}
          aria-label="Principal"
          className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`}
        >
          <ul>
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeRoute === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={ROUTE_PATHS[item.id]}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`site-nav__link ${isCurrent ? 'site-nav__link--active' : ''}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
