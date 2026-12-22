import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { LEAD_UNLOCKED_KEY, SIMULATION_COUNT_KEY } from './hooks/useEmailGate';

describe('App — Fluxo do Simulador e Email Gate', () => {
  it('preenche o formulário, executa a 1ª simulação livre e exibe os 3 cenários comparativos', async () => {
    const user = userEvent.setup();
    render(<App />);

    const revenueInput = screen.getByLabelText(/Faturamento bruto/i);
    await user.clear(revenueInput);
    await user.type(revenueInput, '4.000,00');

    await user.click(
      screen.getByRole('button', { name: /Simular e Comparar Regimes 2027/i }),
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByText(/Recomendação Inteligente/i)).toBeInTheDocument();

    const cpfCard = screen.getByTestId('scenario-card-cpf');
    const nanoCard = screen.getByTestId('scenario-card-nanoempreendedor');
    const meiCard = screen.getByTestId('scenario-card-mei');

    expect(within(cpfCard).getByText(/^Isento de IRPF$/i)).toBeInTheDocument();
    expect(within(nanoCard).getByText(/^Isento de IBS\/CBS$/i)).toBeInTheDocument();
    expect(within(meiCard).getByText(/^Mais Econômico$/i)).toBeInTheDocument();

    // Verifica tabela acessível
    expect(
      screen.getByRole('table', {
        name: /Resumo comparativo anual por regime tributário/i,
      }),
    ).toBeInTheDocument();
    expect(window.localStorage.getItem(SIMULATION_COUNT_KEY)).toBe('1');
  });

  it('aciona o Email Gate na 2ª simulação, valida e-mail e libera simulações ilimitadas', async () => {
    const user = userEvent.setup();
    render(<App />);

    const submitButton = screen.getByRole('button', {
      name: /Simular e Comparar Regimes 2027/i,
    });

    // 1ª simulação: livre
    await user.click(submitButton);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // 2ª simulação: abre Email Gate
    await user.click(submitButton);
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeVisible();
    expect(
      within(dialog).getByText(/Uau, você está fazendo contas como um CFO!/i),
    ).toBeInTheDocument();

    const emailInput = within(dialog).getByLabelText(/Seu melhor e-mail/i);
    const unlockBtn = within(dialog).getByRole('button', {
      name: /Liberar Simulações Ilimitadas/i,
    });

    // E-mail inválido mantém o modal aberto
    await user.type(emailInput, 'email-invalido');
    await user.click(unlockBtn);
    expect(within(dialog).getByRole('alert')).toHaveTextContent(
      /e-mail válido/i,
    );
    expect(dialog).toBeVisible();

    // E-mail válido desbloqueia e salva no localStorage
    await user.clear(emailInput);
    await user.type(emailInput, 'cfo@exemplo.com.br');
    await user.click(unlockBtn);

    expect(window.localStorage.getItem(LEAD_UNLOCKED_KEY)).toBe('true');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // 3ª simulação: não abre mais o modal
    await user.click(submitButton);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(window.localStorage.getItem(SIMULATION_COUNT_KEY)).toBe('3');
  });

  it('alterna entre Transição 2027 (10,5%) e Alíquota Cheia Estimada (28%) atualizando o IBS/CBS', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(LEAD_UNLOCKED_KEY, 'true');
    render(<App />);

    const revenueInput = screen.getByLabelText(/Faturamento bruto/i);
    await user.clear(revenueInput);
    await user.type(revenueInput, '10.000,00');

    // Simula em Transição 2027 (10,5% sobre R$ 120.000 = R$ 12.600,00/ano)
    await user.click(
      screen.getByRole('button', { name: /Simular e Comparar Regimes 2027/i }),
    );
    const cpfCard = screen.getByTestId('scenario-card-cpf');
    expect(cpfCard).toHaveTextContent('12.600,00');

    // Alterna para Alíquota Cheia Estimada (28% sobre R$ 120.000 = R$ 33.600,00/ano)
    await user.click(screen.getByLabelText(/Alíquota Cheia Estimada \(28%\)/i));
    await user.click(
      screen.getByRole('button', { name: /Simular e Comparar Regimes 2027/i }),
    );
    expect(screen.getByTestId('scenario-card-cpf')).toHaveTextContent('33.600,00');
  });
});
