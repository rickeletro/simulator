import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';
import { LEAD_UNLOCKED_KEY, SIMULATION_COUNT_KEY } from '../hooks/useEmailGate';
import { LOCAL_CONTACTS_STORAGE_KEY } from '../services/contactService';

describe('Navegação institucional, conteúdo editorial e conformidade AdSense', () => {
  it('exibe conteúdo editorial original e FAQ logo na página inicial', () => {
    window.location.hash = '#/';
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: /Por que a isenção de IRPF até R\$ 5\.000 não zera os impostos/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Perguntas Frequentes sobre 2027/i }),
    ).toBeInTheDocument();
  });

  it('navega entre Guia 2027, Sobre, Contato, Privacidade e Termos atualizando título e aria-current', async () => {
    const user = userEvent.setup();
    window.location.hash = '#/';
    render(<App />);

    const headerNav = screen.getByRole('navigation', { name: /Principal/i });

    await user.click(within(headerNav).getByRole('link', { name: /Guia 2027/i }));
    expect(
      screen.getByRole('heading', {
        name: /Guia da Reforma Tributária 2027/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(headerNav).getByRole('link', { name: /Guia 2027/i }),
    ).toHaveAttribute('aria-current', 'page');
    expect(document.title).toContain('Guia da Reforma Tributária 2027');

    await user.click(within(headerNav).getByRole('link', { name: /^Sobre$/i }));
    expect(
      screen.getByRole('heading', {
        name: /Sobre o Simulador Tributário 2027/i,
      }),
    ).toBeInTheDocument();
    expect(document.title).toContain('Sobre o Projeto');

    const footerLegalNav = screen.getByRole('navigation', {
      name: /Links legais e contato/i,
    });
    await user.click(
      within(footerLegalNav).getByRole('link', { name: /Termos de Uso/i }),
    );
    expect(
      screen.getByRole('heading', { name: /^Termos de Uso$/i }),
    ).toBeInTheDocument();
  });

  it('valida e envia mensagem na página de Contato', async () => {
    const user = userEvent.setup();
    window.location.hash = '#/contato';
    render(<App />);

    const main = screen.getByRole('main');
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
    expect(window.localStorage.getItem(LOCAL_CONTACTS_STORAGE_KEY)).toContain(
      'ana@exemplo.com.br',
    );
  });

  it('exibe disclosure obrigatório do Google AdSense e permite apagar dados locais', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(SIMULATION_COUNT_KEY, '2');
    window.localStorage.setItem(LEAD_UNLOCKED_KEY, 'true');
    window.location.hash = '#/politica-de-privacidade';
    render(<App />);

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
