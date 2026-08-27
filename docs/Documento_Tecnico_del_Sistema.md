# Documento Técnico del Sistema

## 1. Introducción

### 1.1 Nombre del sistema

**Sistema de Gestión de Fichas y Tareas**

### 1.2 Objetivo del sistema

El objetivo del sistema es desarrollar una aplicación web que permita gestionar información de manera organizada, mediante la integración de un frontend, un backend y una base de datos. El sistema permite al usuario interactuar con la aplicación y realizar operaciones de consulta y registro de información.

### 1.3 Alcance

El sistema comprende una aplicación web desarrollada con tecnologías frontend y backend, conectada a una base de datos MySQL. El frontend permite la interacción con el usuario, mientras que el backend, desarrollado con Node.js y Express, procesa las solicitudes y proporciona los servicios mediante una API. La base de datos permite almacenar y consultar la información utilizada por el sistema.

El proyecto busca integrar los diferentes módulos de software en un sistema funcional, documentado y preparado para realizar pruebas.


## 2. Arquitectura del Sistema

### 2.1 Descripción general

El sistema está desarrollado bajo una arquitectura cliente-servidor, en la cual el frontend y el backend trabajan de manera integrada.

El **Frontend** está desarrollado con Vite y permite al usuario interactuar con la aplicación mediante una interfaz web. Desde el frontend se realizan solicitudes al backend para consultar, registrar y gestionar la información.

El **Backend** está desarrollado con Node.js y Express. Su función es recibir y procesar las solicitudes realizadas desde el frontend, gestionar las operaciones de la aplicación y comunicarse con la base de datos MySQL.

La comunicación entre el frontend y el backend se realiza mediante una API, utilizando solicitudes HTTP para intercambiar información.

### 2.2 Diagrama de arquitectura

El funcionamiento general de la arquitectura puede representarse de la siguiente manera:

**Usuario → Frontend (Vite) → API REST (Node.js + Express) → Base de datos MySQL**

El usuario interactúa con el frontend. El frontend envía las solicitudes al backend mediante la API REST. El backend procesa las solicitudes y realiza las operaciones necesarias en la base de datos MySQL. Posteriormente, el backend devuelve la información al frontend para mostrarla al usuario.


## 3. Tecnologías Utilizadas

### 3.1 Frontend

* **Vite:** herramienta utilizada para crear y ejecutar el entorno de desarrollo del frontend.

* **JavaScript:** lenguaje utilizado para desarrollar la lógica de interacción de la aplicación.

* **HTML:** utilizado para estructurar los elementos de la interfaz.

* **Tailwind CSS:** utilizado para aplicar estilos y diseñar la interfaz de usuario.

* **Axios:** librería utilizada para realizar solicitudes HTTP y facilitar la comunicación entre el frontend y el backend.


### 3.2 Backend

* **Node.js:** entorno de ejecución utilizado para desarrollar el servidor.

* **Express:** framework utilizado para crear el servidor y desarrollar los endpoints de la API.

* **bcryptjs:** librería utilizada para comparar y validar contraseñas almacenadas mediante hash durante el proceso de autenticación.

* **JSON Web Token (JWT):** tecnología utilizada para generar tokens de autenticación que permiten proteger determinadas rutas del sistema.

### 3.3 Base de datos

* **MySQL:** sistema de gestión de bases de datos utilizado para almacenar y administrar la información del sistema.

### 3.4 Otras herramientas

* **Visual Studio Code:** entorno utilizado para la escritura y edición del código.
* **Git:** herramienta utilizada para el control de versiones del proyecto.
* **GitHub:** plataforma utilizada para almacenar y administrar el código fuente del proyecto.
* **Laragon:** entorno utilizado para facilitar la ejecución y administración de servicios locales, incluyendo MySQL.


## 4. Estructura del Proyecto

El proyecto está organizado en diferentes carpetas y archivos que permiten separar y administrar de manera adecuada los componentes de la aplicación.

### 4.1 Carpeta cliente

La carpeta **cliente** contiene los archivos correspondientes al frontend de la aplicación. En ella se encuentran los elementos necesarios para construir la interfaz que utiliza el usuario y realizar la comunicación con el backend.

El frontend se ejecuta mediante **Vite** y realiza solicitudes a la API del servidor para consultar y gestionar la información.

### 4.2 Carpeta server

La carpeta **server** contiene los archivos correspondientes al backend de la aplicación. En ella se encuentra el servidor desarrollado con **Node.js y Express**, encargado de procesar las solicitudes provenientes del frontend y comunicarse con la base de datos.

### 4.3 Carpeta docs

La carpeta **docs** contiene la documentación relacionada con el proyecto. Su propósito es organizar los documentos y evidencias técnicas generadas durante el desarrollo del sistema.

### 4.4 Archivo README.md

El archivo **README.md** contiene información general del proyecto, incluyendo indicaciones y datos necesarios para conocer, instalar y ejecutar la aplicación.

### 4.5 Organización general

La estructura principal del proyecto puede representarse de la siguiente manera:

```text
lista_proyecto/
│
├── cliente/
│   └── Archivos del frontend
│
├── server/
│   └── Archivos del backend
│
├── docs/
│   └── Documentación del proyecto
│
└── README.md
```


## 5. Módulos del Sistema

El sistema está organizado en diferentes módulos que permiten separar las responsabilidades de la aplicación y facilitar su mantenimiento. El backend utiliza una estructura basada en rutas, controladores, servicios y middleware.

### 5.1 Módulo de autenticación

El módulo de autenticación permite realizar el inicio de sesión de los usuarios registrados en el sistema.

La ruta `POST /api/auth/login` recibe el correo electrónico y la contraseña. El sistema consulta el usuario en la base de datos y utiliza **bcryptjs** para comprobar la contraseña.

Cuando las credenciales son correctas, se genera un **token JWT**, el cual es utilizado para verificar la identidad del usuario en las rutas que requieren autenticación.

### 5.2 Módulo de fichas

El módulo de fichas permite consultar y registrar fichas en la base de datos.

Está compuesto por:

* **Ficha Routes:** define las rutas disponibles para las operaciones de fichas.
* **Ficha Controllers:** recibe y procesa las solicitudes relacionadas con las fichas.
* **Ficha Service:** contiene la lógica para consultar y registrar información en la tabla `fichas`.
* **Base de datos:** almacena la información de las fichas.

Las principales operaciones disponibles son consultar todas las fichas y crear una nueva ficha.

### 5.3 Módulo de rutas

La carpeta `routes` contiene las rutas de la API. Entre ellas se encuentran las rutas de autenticación y las rutas relacionadas con las fichas.

El archivo `app.js` integra las rutas principales utilizando los prefijos:

* `/api/fichas`
* `/api/auth`

### 5.4 Módulo de servicios

La carpeta `services` contiene la lógica encargada de realizar operaciones específicas del sistema.

Entre los servicios identificados se encuentran:

* `Ficha Service`: gestiona las operaciones relacionadas con las fichas.
* `Auth Service`: gestiona la autenticación de usuarios, validación de credenciales y generación de tokens JWT.
* `Auto Service`: contiene funcionalidades relacionadas con el módulo correspondiente.

### 5.5 Módulo de middleware

El proyecto utiliza middleware para realizar procesos que se ejecutan antes de completar determinadas solicitudes.

En el módulo de fichas se utiliza el middleware `verificarToken`, encargado de comprobar el token de autenticación antes de permitir el acceso a la consulta de fichas.

### 5.6 Módulo Frontend

El módulo Frontend corresponde a la carpeta `cliente`. Este módulo proporciona la interfaz mediante la cual el usuario interactúa con el sistema y realiza solicitudes al backend.

La comunicación entre el frontend y el backend se realiza mediante solicitudes HTTP a los endpoints de la API.


## 6. Base de Datos

El sistema utiliza **MySQL** como sistema de gestión de bases de datos. La base de datos permite almacenar y consultar la información relacionada con los usuarios y las fichas del sistema.

### 6.1 Tabla usuarios

La tabla **usuarios** almacena la información necesaria para la autenticación de los usuarios.

| Campo      | Tipo de dato | Descripción                                               |
| ---------- | ------------ | --------------------------------------------------------- |
| `id`       | INT          | Identificador único del usuario.                          |
| `email`    | VARCHAR      | Correo electrónico utilizado para identificar al usuario. |
| `password` | VARCHAR      | Contraseña almacenada de forma segura mediante hash.      |

### 6.2 Tabla fichas

La tabla **fichas** almacena la información correspondiente a las fichas gestionadas por el sistema.

| Campo            | Tipo de dato | Descripción                      |
| ---------------- | ------------ | -------------------------------- |
| `id`             | INT          | Identificador único de la ficha. |
| `nombre`         | VARCHAR      | Nombre de la ficha.              |
| `descripcion`    | VARCHAR      | Descripción asociada a la ficha. |
| `fecha_creacion` | DATE         | Fecha de creación de la ficha.   |

### 6.3 Conexión con el sistema

El backend utiliza una conexión con MySQL mediante el archivo `database.js`. Los servicios del sistema realizan consultas a las tablas `usuarios` y `fichas` para obtener y registrar información.

El módulo de autenticación consulta la tabla `usuarios` para validar las credenciales. El módulo de fichas consulta y registra información en la tabla `fichas`.

Las contraseñas no se almacenan ni se comparan directamente en texto plano. El sistema utiliza bcryptjs para comparar la contraseña ingresada por el usuario con el valor almacenado mediante hash.


## 7. Endpoints de la API

El backend del sistema proporciona una API REST desarrollada con **Node.js y Express**. Los endpoints permiten al frontend comunicarse con el servidor para realizar operaciones de autenticación y gestión de fichas.

### 7.1 Lista de endpoints

| Método | Ruta              | Descripción                                                                                             |
| ------ | ----------------- | ------------------------------------------------------------------------------------------------------- |
| POST   | `/api/auth/login` | Permite iniciar sesión mediante correo electrónico y contraseña y genera un token JWT.                  |
| GET    | `/api/fichas`     | Permite consultar todas las fichas registradas en la base de datos. Requiere un token de autenticación. |
| POST   | `/api/fichas`     | Permite registrar una nueva ficha en la base de datos.                                                  |

### 7.2 Descripción de los endpoints

**POST /api/auth/login**

Recibe el correo electrónico y la contraseña del usuario. El sistema valida las credenciales utilizando la información almacenada en la tabla `usuarios`. Si las credenciales son correctas, genera un token JWT.

**GET /api/fichas**

Permite obtener todas las fichas almacenadas en la base de datos. Esta ruta utiliza el middleware `verificarToken`, por lo que requiere un token válido para acceder a la información.

**POST /api/fichas**

Permite crear una nueva ficha. El endpoint recibe el nombre de la ficha y utiliza el servicio correspondiente para almacenarla en la base de datos.

### 7.3 Respuestas y manejo de errores

La API utiliza códigos de estado HTTP para informar el resultado de las operaciones.

Entre los códigos utilizados se encuentran:

* **200:** solicitud procesada correctamente.
* **201:** registro creado correctamente.
* **400:** solicitud incorrecta o falta información obligatoria.
* **401:** credenciales incorrectas o falta de autorización.
* **500:** error interno del servidor.



## 8. Flujo de Funcionamiento

El sistema funciona mediante la comunicación entre el frontend, el backend y la base de datos MySQL. El usuario interactúa con el frontend, el cual realiza solicitudes a la API del backend para ejecutar las diferentes operaciones.

### 8.1 Flujo de inicio de sesión

El proceso de inicio de sesión funciona de la siguiente manera:

1. El usuario ingresa su correo electrónico y contraseña desde el frontend.
2. El frontend envía los datos al endpoint `POST /api/auth/login`.
3. El backend recibe el correo y la contraseña.
4. El servicio de autenticación consulta la tabla `usuarios` en la base de datos MySQL para encontrar el usuario.
5. El sistema utiliza **bcryptjs** para comparar la contraseña ingresada con la contraseña almacenada mediante hash.
6. Si las credenciales son correctas, el sistema genera un token **JWT** con una duración de una hora.
7. El backend devuelve el token al frontend.
8. El token puede ser utilizado para acceder a las rutas que requieren autenticación.

Si las credenciales son incorrectas, el sistema devuelve una respuesta de error indicando que el usuario no pudo ser autenticado.

### 8.2 Flujo de consulta de fichas

Para consultar las fichas, el usuario debe contar con un token de autenticación válido.

El proceso funciona de la siguiente manera:

1. El usuario solicita consultar las fichas desde el frontend.
2. El frontend realiza una solicitud `GET /api/fichas`.
3. El middleware `verificarToken` comprueba el token de autenticación.
4. Si el token es válido, la solicitud continúa hacia el controlador de fichas.
5. El controlador utiliza el servicio `Ficha Service`.
6. El servicio realiza una consulta a la tabla `fichas` de MySQL.
7. La información obtenida se devuelve al controlador.
8. El backend responde al frontend con la lista de fichas en formato JSON.
9. El frontend muestra las fichas al usuario.

### 8.3 Flujo de creación de fichas

Para registrar una nueva ficha:

1. El usuario ingresa el nombre de la ficha desde el frontend.
2. El frontend envía una solicitud `POST /api/fichas`.
3. El controlador recibe la información enviada.
4. El controlador verifica que el nombre de la ficha haya sido proporcionado.
5. El controlador llama al servicio `crearFicha`.
6. El servicio ejecuta una consulta `INSERT` en la tabla `fichas`.
7. MySQL almacena la nueva ficha.
8. El backend devuelve la información de la ficha creada al frontend.
9. El frontend presenta el resultado al usuario.


## 9. Requisitos de Instalación y Ejecución

### 9.1 Requisitos

Para ejecutar el sistema se requiere contar con:

* **Node.js** instalado en el equipo.
* **MySQL** para la gestión de la base de datos.
* **Laragon** para facilitar la ejecución del entorno local y del servicio MySQL.
* **Visual Studio Code** u otro editor de código.
* Acceso al código fuente del proyecto.

### 9.2 Instalación de dependencias

Después de obtener el proyecto, se debe ingresar a las carpetas `cliente` y `server` e instalar las dependencias correspondientes mediante el administrador de paquetes utilizado por el proyecto.

En la carpeta `server` se instalan las dependencias del backend y en la carpeta `cliente` las dependencias del frontend.

### 9.3 Configuración de la base de datos

Se debe iniciar el servicio **MySQL** y verificar que la base de datos del proyecto se encuentre disponible.

El archivo `.env` del servidor contiene las variables de configuración necesarias para la conexión con la base de datos y otros parámetros utilizados por el backend.

### 9.4 Ejecución del backend

Para iniciar el servidor backend se debe ingresar a la carpeta `server` y ejecutar el comando correspondiente definido en el archivo `package.json`.

El servidor utiliza el puerto **3000**.

### 9.5 Ejecución del frontend

Para ejecutar el frontend se debe ingresar a la carpeta `cliente` y utilizar el comando de desarrollo definido en su `package.json`.

Una vez iniciado, Vite proporciona una dirección local para acceder a la aplicación desde el navegador.

### 9.6 Funcionamiento

Una vez iniciados el backend, el frontend y el servicio MySQL, el usuario puede acceder a la aplicación desde el navegador.

El frontend se comunica con el backend mediante los endpoints de la API, mientras que el backend realiza las operaciones correspondientes sobre la base de datos MySQL.


## 10. Conclusiones

El desarrollo del sistema permitió integrar diferentes componentes de software para construir una aplicación web funcional. La arquitectura implementada permite separar las responsabilidades del frontend, backend, servicios, controladores, rutas y base de datos.

El backend desarrollado con **Node.js y Express** proporciona una API REST que permite realizar operaciones de autenticación y gestión de fichas. La conexión con **MySQL** permite almacenar y consultar la información de usuarios y fichas de manera organizada.

El sistema incorpora mecanismos de autenticación mediante **bcryptjs** y **JSON Web Token (JWT)**, permitiendo validar las credenciales de los usuarios y proteger determinadas operaciones.

La organización del proyecto mediante módulos facilita su mantenimiento, comprensión y futura ampliación. La documentación técnica permite identificar la estructura, las tecnologías utilizadas, los módulos, la base de datos, los endpoints y el funcionamiento general del sistema.

En conclusión, el proyecto integra los principales componentes necesarios para una aplicación web, permitiendo disponer de un sistema estructurado, documentado y preparado para las correspondientes pruebas de funcionamiento y aceptación.

