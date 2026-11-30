import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react-native';
import { Contador } from '../Contador';

describe('Componente Contador', () => {
  it('1. deve exibir o título personalizado enviado via props', async () => {
    await render(<Contador titulo="Pontuação do Jogo" />);

    expect(screen.getByText('Pontuação do Jogo')).toBeTruthy();
  });

  it('2. deve atualizar o valor corretamente após somar e subtrair em sequência', async () => {
    await render(<Contador />);

    const botaoMais = screen.getByTestId('btn-incrementar');
    const botaoMenos = screen.getByTestId('btn-decrementar');
    const visor = screen.getByTestId('valor-contador');

    await fireEvent.press(botaoMais);
    await fireEvent.press(botaoMais);
    await fireEvent.press(botaoMais);
    await fireEvent.press(botaoMenos);

    expect(visor.props.children).toBe(2);
  });

  it('3. deve manter o valor em 0 se o usuário clicar em -1 logo ao abrir o app', async () => {
    await render(<Contador />);

    const botaoMenos = screen.getByTestId('btn-decrementar');
    const visor = screen.getByTestId('valor-contador');

    await fireEvent.press(botaoMenos);
    await fireEvent.press(botaoMenos);

    expect(visor.props.children).toBe(0);
  });
});
