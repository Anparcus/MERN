import React from 'react';
import { Link } from 'react-router-dom';

const Barra = () => (
     <header className="app-header">
          <p className="nombre-usuario">Modo <span>demostración local</span></p>
          <nav className="nav-principal">
               <Link to="/">Salir de la demo</Link>
          </nav>
     </header>
);
export default Barra;
