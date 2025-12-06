# Aplicación React con Formulario y Validaciones
Este reto se centra en el desarrollo de un componente funcional en React que implemente un formulario con validaciones básicas. El objetivo principal es consolidar el uso de los hooks useState, useEffect y useRef para manejar el estado, validar datos y acceder directamente a valores de los inputs.

# Reto Semana 19
Implementar un formulario simple que cumpla con los siguientes requisitos:

**Componente Formulario (Formulario.jsx)**

- Crear un componente funcional llamado Formulario que contenga los siguientes campos:
  - nombre: campo de texto para ingresar el nombre.
  - apellido: campo de texto para ingresar el apellido.
  - email: campo de texto para ingresar el correo electrónico.
  - password: campo de contraseña para ingresar la contraseña.
  - confirmPassword: campo de contraseña para confirmar la contraseña.
  - submit: botón para enviar el formulario.

**Hooks utilizados**
- useState: almacenar el estado de cada campo y el mensaje de validación.
- useEffect: validar que las contraseñas coincidan mientras el usuario escribe.
- useRef: obtener el valor de los campos de contraseña y compararlos.

**Validaciones requeridas**
- Los campos de nombre, apellido y correo electrónico son obligatorios.
- El correo electrónico debe tener un formato válido.
- Las contraseñas deben coincidir.
- Al enviar el formulario, se muestra un mensaje de éxito si todo es válido, o un mensaje de error en caso contrario.

# Tecnologías utilizadas
- React
- JavaScript
- Vite
- Hooks
- Componentes Funcionales

# Estructura del Proyecto
```
retoSemana19/my-react-app/
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   ├── Formulario.css       ← Estilo global
│   ├── Formulario.jsx       ← Componente del formulario con validaciones
│   └── main.jsx             ← Punto de montaje de la aplicación
├── package.json
└── vite.config.js
```
Cómo ejecutar
- Instala dependencias (si es un proyecto nuevo):
```npm install```
- Ejecuta el servidor de desarrollo de Vite:
```npm run dev```
- Abre la URL que te proporciona el terminal (generalmente http://localhost:5173/).

# Resultados y Funcionalidades
### Formulario Inicial
La aplicación muestra un formulario con los campos requeridos. (ejemplo: nombre, apellido, email, contraseña y confirmación de contraseña)
<img width="1914" height="439" alt="image" src="https://github.com/user-attachments/assets/3d643484-1c7e-4295-a1ab-01fa1a93afed" />

### Validación de Email
Si el correo no tiene un formato válido, se muestra un mensaje de error.
<img width="1912" height="415" alt="image" src="https://github.com/user-attachments/assets/662fcc4d-0060-42b8-acad-637825f85288" />

### Validación de Contraseñas
Si las contraseñas no coinciden, se muestra un mensaje de error dinámico.
<img width="1907" height="451" alt="image" src="https://github.com/user-attachments/assets/d437899e-ea72-420d-8239-bbbff89196aa" />

### Envío Correcto
Si todos los campos son válidos, aparece el mensaje: "Formulario enviado con éxito ✅"
<img width="1911" height="456" alt="image" src="https://github.com/user-attachments/assets/1b013471-d1c8-4336-8cbc-06646ad6c84e" />
