import { render, screen } from '@testing-library/react';
import FormularioLogin from './FormularioLogin';

test('el botón Login está deshabilitado al iniciar', () => {
  render(<FormularioLogin />);
  const botonLogin = screen.getByRole('button', { name: /login/i });
  expect(botonLogin).toBeDisabled();
});

