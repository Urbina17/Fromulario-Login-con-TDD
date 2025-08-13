import { render, screen, fireEvent } from '@testing-library/react';
import FormularioLogin from './FormularioLogin';

test('el botón se habilita cuando usuario y contraseña tienen contenido', () => {
  render(<FormularioLogin />);
  
  const inputUsuario = screen.getByPlaceholderText(/usuario/i);
  const inputContrasena = screen.getByPlaceholderText(/contraseña/i);
  const botonLogin = screen.getByRole('button', { name: /login/i });

  // Simulamos escribir en ambos campos
  fireEvent.change(inputUsuario, { target: { value: 'Diego' } });
  fireEvent.change(inputContrasena, { target: { value: '1234' } });

  expect(botonLogin).toBeEnabled();
});

