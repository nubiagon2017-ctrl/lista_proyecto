# Sistema de Gestión de Fichas

Aplicación full-stack para gestionar fichas.  
Permite crear y listar fichas, además de autenticación de usuarios.

---

## Descripción

Este sistema está compuesto por dos partes principales:

- **Frontend (`cliente`)**: Interfaz de usuario construida con HTML, CSS (Tailwind) y JavaScript.
- **Backend (`server`)**: API REST desarrollada con Node.js y Express.

---

## Estructura del Proyecto
proyecto/
├── cliente/                 # Frontend
│   ├── src/
│   │   ├── main.js         # Lógica principal del frontend
│   │   └── style.css       # Estilos
│   ├── index.html
│   ├── package.json
│   └── ...
│
└── server/                  # Backend
├── src/
│   ├── controllers/     # Controladores (lógica de las peticiones)
│   ├── routes/          # Definición de rutas/endpoints
│   ├── services/        # Lógica de negocio y acceso a datos
│   ├── middlewares/     # Middlewares (autenticación, validaciones, etc.)
│   ├── config/          # Configuraciones del servidor
│   └── assets/          # Recursos estáticos
└── package.json
text---

## Módulos Principales

### Frontend (`cliente`)
- **main.js**: Punto de entrada. Se encarga de la interacción con el usuario y las peticiones al backend.

### Backend (`server`)
- **controllers/**: Manejan las peticiones HTTP y llaman a los servicios.
- **routes/**: Definen los endpoints de la API.
- **services/**: Contienen la lógica de negocio.
- **middlewares/**: Funciones intermedias (ejemplo: verificación de token).
- **config/**: Configuración del servidor (puerto, base de datos, etc.).

---

## Tecnologías Utilizadas

**Frontend:**
- HTML5
- CSS3 + Tailwind CSS
- JavaScript (ES Modules)
- Axios (para las peticiones HTTP)

**Backend:**
- Node.js
- Express
- JavaScript (ES Modules)

---

## Cómo Ejecutar el Proyecto

### 1. Backend
```bash
cd server
npm install
npm start
El servidor se ejecutará en: http://localhost:3000
2. Frontend
Bashcd cliente
pnpm install
pnpm dev

Endpoints Principales
Método,Ruta,Descripción
GET,/api/fichas,Obtener todas las fichas (requiere token)
POST,/api/fichas,Crear una nueva ficha
POST,/api/auth/login,Iniciar sesión



























