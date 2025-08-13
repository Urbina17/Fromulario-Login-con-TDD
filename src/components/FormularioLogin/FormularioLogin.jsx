import React, { useState } from 'react';

function FormularioLogin() {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');

  const habilitarBoton = usuario.trim() !== '' && contrasena.trim() !== '';

  return (
    <form>
      <input
        type="text"
        placeholder="Usuario"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
      />
      <input
        type="password"
        placeholder="Contraseña"
        value={contrasena}
        onChange={(e) => setContrasena(e.target.value)}
      />
      <button disabled={!habilitarBoton}>Login</button>
    </form>
  );
}

export default FormularioLogin;


