import React from 'react';

function FormularioLogin() {
  return (
    <form>
      <input type="text" placeholder="Usuario" />
      <input type="password" placeholder="Contraseña" />
      <button disabled>Login</button>
    </form>
  );
}

export default FormularioLogin;

