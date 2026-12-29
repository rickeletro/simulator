import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';
import { LEAD_UNLOCKED_KEY, SIMULATION_COUNT_KEY } from '../hooks/useEmailGate';
import { LOCAL_CONTACTS_STORAGE_KEY } from '../services/contactService';

describe('Navegação institucional, URLs limpas, artigos e conformidade AdSense', () => {
  it('exibe conteúdo editorial original, 3 artigos em destaque e FAQ na página inicial', () => {
    window.history.replaceState({}, '', '/');
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: /Por que a isenção de IRPF até R\$ 5\.000 não zera os impostos/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Artigos em destaque sobre 2027/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Perguntas Frequentes sobre 2027/i }),
    ).toBeInTheDocument();
  });

  it('navega por URLs limpas entre Guia, Artigos, Sobre e Termos atualizando pathname, título e aria-current', async () => {
    const user = userEvent.setup();
    window.history.replaceState({}, '', '/');
    render(<App />);

    const headerNav = screen.getByRole('navigation', { name: /Principal/i });

    await user.click(within(headerNav).getByRole('link', { name: /Guia 2027/i }));
    expect(window.location.pathname).toBe('/guia-reforma-2027/');
    expect(
      screen.getByRole('heading', {
        name: /Guia da Reforma Tributária 2027/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(headerNav).getByRole('link', { name: /Guia 2027/i }),
    ).toHaveAttribute('aria-current', 'page');
    expect(document.title).toContain('Guia da Reforma Tributária 2027');

    const footerContentNav = screen.getByRole('navigation', {
      name: /Navegação do rodapé/i,
    });
    await user.click(
      within(footerContentNav).getByRole('link', {
        name: /Nanoempreendedor 2027/i,
      }),
    );
    expect(window.location.pathname).toBe('/artigos/nanoempreendedor-2027/');
    expect(
      screen.getByRole('heading', {
        name: /Nanoempreendedor em 2027: regras, limite de R\$ 55 mil/i,
      }),
    ).toBeInTheDocument();

    await user.click(
      within(footerContentNav).getByRole('link', {
        name: /IRPF R\$ 5\.000 vs\. IBS\/CBS/i,
      }),
    );
    expect(window.location.pathname).toBe('/artigos/irpf-isencao-5000-ibs-cbs/');

    await user.click(
      within(footerContentNav).getByRole('link', {
        name: /MEI R\$ 110 mil em 2027/i,
      }),
    );
    expect(window.location.pathname).toBe(
      '/artigos/mei-110-mil-2027-e-profissoes-vedadas/',
    );

    await user.click(within(headerNav).getByRole('link', { name: /^Sobre$/i }));
    expect(window.location.pathname).toBe('/sobre/');
    expect(
      screen.getByRole('heading', {
        name: /Sobre o Simulador Tributário 2027/i,
      }),
    ).toBeInTheDocument();

    const footerLegalNav = screen.getByRole('navigation', {
      name: /Links legais e contato/i,
    });
    await user.click(
      within(footerLegalNav).getByRole('link', { name: /Termos de Uso/i }),
    );
    expect(window.location.pathname).toBe('/termos-de-uso/');
    expect(
      screen.getByRole('heading', { name: /^Termos de Uso$/i }),
    ).toBeInTheDocument();
  });

  it('exibe e-mail público oficial, valida e registra mensagem na página de Contato sem texto de rascunho', async () => {
    const user = userEvent.setup();
    window.history.replaceState({}, '', '/contato/');
    render(<App />);

    const main = screen.getByRole('main');
    expect(
      within(main).getAllByRole('link', {
        name: /ricardo\.souza\.net@hotmail\.com/i,
      }).length,
    ).toBeGreaterThanOrEqual(1);

    const submitBtn = within(main).getByRole('button', {
      name: /Enviar mensagem/i,
    });
    await user.click(submitBtn);
    expect(within(main).getByText(/Informe seu nome/i)).toBeInTheDocument();

    await user.type(within(main).getByLabelText(/Nome/i), 'Ana Paula');
    await user.type(within(main).getByLabelText(/E-mail/i), 'ana@exemplo.com.br');
    await user.type(
      within(main).getByLabelText(/Mensagem/i),
      'Gostaria de sugerir a inclusão do CNAE de tradutor independente.',
    );
    await user.click(submitBtn);

    expect(
      await screen.findByText(/Mensagem registrada com sucesso/i),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Ambiente sem webhook/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Abrir no seu aplicativo de e-mail/i }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:ricardo.souza.net@hotmail.com'),
    );
    expect(window.localStorage.getItem(LOCAL_CONTACTS_STORAGE_KEY)).toContain(
      'ana@exemplo.com.br',
    );
  });

  it('exibe disclosure definitivo do Google AdSense, e-mail LGPD e permite apagar dados locais', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(SIMULATION_COUNT_KEY, '2');
    window.localStorage.setItem(LEAD_UNLOCKED_KEY, 'true');
    window.history.replaceState({}, '', '/politica-de-privacidade/');
    render(<App />);

    expect(
      screen.getByText(/Este site utiliza o/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/está preparado para utilizar/i),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /ricardo\.souza\.net@hotmail\.com/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Configurações de Anúncios do Google/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Políticas de Publicidade do Google/i }),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', {
        name: /Apagar dados salvos neste navegador/i,
      }),
    );

    expect(screen.getByText(/foram apagados do seu navegador/i)).toBeInTheDocument();
    expect(window.localStorage.getItem(SIMULATION_COUNT_KEY)).toBeNull();
    expect(window.localStorage.getItem(LEAD_UNLOCKED_KEY)).toBeNull();
  });
});
