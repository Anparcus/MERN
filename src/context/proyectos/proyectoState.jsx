import React, { useReducer } from 'react';


import proyectoContext from './proyectoContext';
import proyectoReducer from './proyectoReducer';
import {
     FORMULARIO_PROYECTO,
     AGREGAR_PROYECTO,
     VALIDAR_FORMULARIO,
     PROYECTO_ACTUAL,
     ELIMINAR_PROYECTO
} from '../../types';


const ProyectoState = props => {

     const proyectos = [
          { id: 1, nombre: 'Tienda Virtual' },
          { id: 2, nombre: 'Intranet' },
          { id: 3, nombre: 'Diseño de Sitio Web' },
          { id: 4, nombre: 'Mern' }

     ]

     const initialState = {
          proyectos,
          formulario: false,
          errorformulario: false,
          proyecto: null
     }

     //Dispatch para ejecutar las acciones
     const [state, dispatch] = useReducer(proyectoReducer, initialState);

     //Serie de funciones para el CRUD
     const mostrarFormulario = () => {
          dispatch({
               type: FORMULARIO_PROYECTO
          })
     }

     //Obtener lod proyectos
     const obtenerProyectos = () => {}; // Local state is initialized once, not reset on navigation.


     //Agregar nuevo proyecto
     const agregarProyecto = proyecto => {
          const nuevo = {...proyecto, id: globalThis.crypto.randomUUID()};

          //insertamos el proyecto en el State
          dispatch({
               type: AGREGAR_PROYECTO,
               payload: nuevo
          })

     }

     //valida el formulario por errores
     const mostrarError = () => {
          dispatch({
               type: VALIDAR_FORMULARIO
          })
     }

     //Selecciona el Proyecto que el usuario dio click
     const proyectoActual = proyectoId => {
          dispatch({
               type: PROYECTO_ACTUAL,
               payload: proyectoId
          })
     }

     //Elimina el proyecto
     const eliminarProyecto = proyectoId => {
          dispatch({
               type: ELIMINAR_PROYECTO,
               payload: proyectoId
          })
     }

     return (
          <proyectoContext.Provider
               value={{
                    proyectos: state.proyectos,
                    formulario: state.formulario,
                    errorformulario: state.errorformulario,
                    proyecto: state.proyecto,
                    mostrarFormulario,
                    obtenerProyectos,
                    agregarProyecto,
                    mostrarError,
                    proyectoActual,
                    eliminarProyecto
               }}
          >
               {props.children}
          </proyectoContext.Provider>
     )
}

export default ProyectoState;
