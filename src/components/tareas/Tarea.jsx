import React from 'react';


const Tarea = ({ tarea }) => {
     return (
          <li className="tarea sombra">
               <p>{tarea.nombre}</p>
               <div className="estado">
                    {tarea.estado
                         ? (
                              <button disabled
                                   type="button"
                                   className="completo"
                              >
                                   Completo
                              </button>
                         ) : (
                              <button disabled
                                   type="button"
                                   className="incompleto"
                              >
                                   incompleto
                              </button>
                         )
                    }
               </div>
               <div className="acciones">
                    <button disabled
                         type="button"
                         className="btn btn-primario"
                    >Editar
                    </button>
                    <button disabled
                         type="button"
                         className="btn btn-secundario"
                    >Eliminar</button>
               </div>
          </li>
     );
}

export default Tarea;
