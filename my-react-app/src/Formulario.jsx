import { useState, useEffect, useRef } from 'react';

const Formulario = () => {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [match, setMatch] = useState(true);

  const passwordRef = useRef();
  const confirmPasswordRef = useRef();

  useEffect(() => {
    const pass = passwordRef.current?.value;
    const confirm = confirmPasswordRef.current?.value;
    setMatch(pass === confirm);
  }, [password, confirmPassword]);

  const validarEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nombre || !apellido || !email) {
      setMensaje('Todos los campos son obligatorios.');
      return;
    }

    if (!validarEmail(email)) {
      setMensaje('El correo electrónico no es válido.');
      return;
    }

    if (!match) {
      setMensaje('Las contraseñas no coinciden.');
      return;
    }

    setMensaje('Formulario enviado con éxito ✅');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Formulario</h2>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <input
        type="text"
        placeholder="Apellido"
        value={apellido}
        onChange={(e) => setApellido(e.target.value)}
      />
      <input
        type="email"
        placeholder="Correo electrónico"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Contraseña"
        ref={passwordRef}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        type="password"
        placeholder="Confirmar contraseña"
        ref={confirmPasswordRef}
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      <button type="submit">Enviar</button>

      {mensaje && <p>{mensaje}</p>}
    </form>
  );
};

export default Formulario;
