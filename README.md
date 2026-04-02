Este es mi primer proyecto de Backend en Node.js, desarrollado como parte de mi formación en la Universidad de Ibagué. Es una API REST funcional que permite gestionar una lista de usuarios con persistencia de datos en un archivo físico.

Tecnologías Usadas-----
Node.js: Entorno de ejecución para JavaScript.

Express.js: Framework para el manejo de rutas y servidor HTTP.

FS (File System): Módulo nativo de Node para la persistencia de datos en archivos JSON.

Thunder Client: Para el testing de los endpoints.

Características---
[x] Servidor básico con Express.

[x] Persistencia de datos en un archivo database.json.

[x] Manejo de errores en lectura y escritura de archivos.

[x] CRUD Completo:

GET /: Mensaje de bienvenida.

GET /users: Listado de todos los usuarios.

POST /users: Creación de un nuevo usuario enviando un JSON.

Cómo ejecutarlo------
Clona este repositorio.

Abre la terminal en la carpeta del proyecto.

Instala las dependencias:

Bash
npm install
Inicia el servidor:

Bash
node server.js
El servidor estará corriendo en: http://localhost:3000

Ejemplo de uso (POST)------
Para crear un usuario, envía un POST a /users con el siguiente cuerpo:

JSON
{
  "nombre": "Pepito",
  "email": "Pepito@ejemplo.com",
  "rol": "Backend Developer"
}