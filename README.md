# MERN

Versión educativa histórica de la interfaz de proyectos y tareas. Esta rama es independiente de MERNTASKS-cliente y MERN-servidor: no contiene una autenticación real, una API ni persistencia en MongoDB.

## Ejecución local

- Node.js 22.12+ (rama 22 LTS) o Node.js 24 LTS.
- `npm ci`: instalación reproducible.
- `npm start`: Vite, limitado a 127.0.0.1.
- `npm run build`: salida estática en dist/.
- `npm test`: compila y comprueba la demostración con un DOM simulado y sin acceso a red.

## Alcance de la demostración

En las pantallas históricas de inicio de sesión y registro se indica que son ejemplos sin autenticación; los campos están deshabilitados y hay un enlace a la demostración. Se conservan los cuatro proyectos y las tareas de ejemplo originales. Se pueden seleccionar, crear y eliminar proyectos en memoria, así como consultar las tareas de cada proyecto. Las operaciones de tareas que no estaban implementadas se mantienen deshabilitadas. Los datos se reinician al recargar la aplicación. No introducir datos reales ni utilizar este prototipo como aplicación de producción.

## Mantenimiento de seguridad

Se sustituye Create React App 4 por Vite 7 y React 18, conservando las rutas de React Router 5, componentes, estilos y recursos locales. Se elimina el antiguo código de telemetría que no se utilizaba y las dependencias de pruebas sin pruebas asociadas; se incorpora una prueba reproducible del prototipo. Las hojas de estilos externas se sustituyen por normalize.css local y fuentes de respaldo. Se utiliza crypto.randomUUID para los proyectos de ejemplo, evitando una dependencia transitiva no declarada. Se conserva el historial y no se cambia la rama secundaria develop.

No se ha realizado ningún despliegue. Para un cliente con autenticación y CRUD reales consultar Anparcus/MERNTASKS-cliente y Anparcus/MERN-servidor, sin reutilizar credenciales históricas.
