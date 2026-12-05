import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  //State para iniciar sesión
  const [usuario, guardarUsuario] = useState({
    email: '',
    password: '',
  });

  //Extraer Usuario
  const { email, password } = usuario;

  const onChange = e => {
    guardarUsuario({
      ...usuario,
      [e.target.name]: e.target.value
    })
  }

  //Cuando el usuario quiere iniciar sesión
  const onSubmit = e => {
    e.preventDefault();

    //Validar que no haya campos Vacios

    //Pasarlo al action
  };

  return (
    <div className="form-usuario">
      <div className="contenedor-form sombra-dark">
        <h1>Iniciar Sesión</h1>
        <p role="status">Demostración local. No hay autenticación ni registro real; no introduzcas credenciales.</p>
        <Link to="/proyectos" className="btn btn-primario btn-block">Abrir demostración</Link>
        <form onSubmit={onSubmit}>
          <div className="campo-form">
            <label htmlFor="email">Email</label>
            <input disabled
              type="email"
              id="email"
              name="email"
              placeholder="Tu Email"
              value={email}
              onChange={onChange}
            />
          </div>
          <div className="campo-form">
            <label htmlFor="password">Password</label>
            <input disabled
              type="password"
              id="password"
              name="password"
              placeholder="Tu password"
              value={password}
              onChange={onChange}
            />
          </div>

          <div className="campo-form">
            <input disabled
              type="submit"
              className="btn btn-primario btn-block"
              value="Iniciar Sesión"
            />
          </div>
        </form>
        <Link to={"/nueva-cuenta"} className="enlace-cuenta">
          Obtener Cuenta
        </Link>
      </div>
    </div>
  );
}

export default Login;
