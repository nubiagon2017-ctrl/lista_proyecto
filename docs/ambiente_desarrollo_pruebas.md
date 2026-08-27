# Ambiente de Desarrollo y Pruebas

## 1. Ambiente de Desarrollo

El proyecto fue desarrollado utilizando diferentes herramientas y tecnologías que permitieron crear, ejecutar, probar y administrar la aplicación web.

### 1.1 Visual Studio Code

Visual Studio Code fue utilizado como entorno de desarrollo para la creación y edición del código fuente del frontend y backend del sistema.

### 1.2 Node.js

Node.js fue utilizado como entorno de ejecución para el desarrollo y funcionamiento del backend de la aplicación.

### 1.3 Vite

Vite fue utilizado para crear y ejecutar el entorno de desarrollo del frontend, permitiendo visualizar la aplicación en el navegador durante el proceso de desarrollo.

### 1.4 MySQL

MySQL fue utilizado como sistema de gestión de bases de datos para almacenar la información de usuarios y fichas.

### 1.5 Laragon

Laragon fue utilizado como entorno local para facilitar la ejecución y administración del servicio MySQL.

### 1.6 Git y GitHub

Git fue utilizado para el control de versiones del proyecto y GitHub para almacenar y administrar el repositorio del código fuente.

## 2. Ambiente de Pruebas

El ambiente de pruebas permitió verificar el funcionamiento de los diferentes componentes del sistema, incluyendo el backend, la base de datos y la comunicación mediante la API.

### 2.1 Pruebas del servidor backend

Se realizaron pruebas para verificar que el servidor desarrollado con Node.js y Express iniciara correctamente y quedara disponible en el puerto 3000.

Durante las pruebas se verificó el funcionamiento del servidor y la recepción de solicitudes HTTP.

### 2.2 Pruebas de conexión con la base de datos

Se realizaron pruebas para comprobar la conexión entre el backend y la base de datos MySQL.

Se verificó la conexión correcta entre Node.js y MySQL y la disponibilidad de la base de datos utilizada por el sistema.

### 2.3 Pruebas de autenticación

Se realizaron pruebas del proceso de inicio de sesión mediante el endpoint:

`POST /api/auth/login`

La prueba permitió verificar la validación del correo electrónico y la contraseña del usuario. Cuando las credenciales son correctas, el sistema genera un token JWT.

### 2.4 Pruebas del módulo de fichas

El sistema cuenta con un módulo de fichas que permite realizar operaciones mediante la API.

Entre las operaciones implementadas se encuentran:

* Consulta de fichas mediante `GET /api/fichas`.
* Creación de fichas mediante `POST /api/fichas`.
* Protección de las rutas mediante middleware de autenticación.

### 2.5 Pruebas de comunicación entre frontend y backend

Se verificó la comunicación entre el frontend y el backend mediante solicitudes HTTP.

El frontend realiza peticiones a la API para consultar y enviar información al servidor.

## 3. Evidencias de las Pruebas

Las pruebas realizadas durante el desarrollo permitieron comprobar el funcionamiento de los diferentes componentes del sistema.

### 3.1 Evidencia de ejecución del backend

Se verificó que el servidor backend iniciara correctamente y quedara disponible en el puerto 3000.

**Evidencia:** `evidencia_servidor.png`

La captura muestra el servidor ejecutándose correctamente y la conexión establecida con MySQL.

### 3.2 Evidencia de conexión con la base de datos

Se verificó la conexión entre el backend y la base de datos MySQL.

**Evidencia:** `evidencia_base_datos.png`

La captura muestra la base de datos y las tablas utilizadas por el sistema.

### 3.3 Evidencia de autenticación

Se realizó una prueba del proceso de inicio de sesión utilizando el endpoint:

`POST /api/auth/login`

La prueba permitió comprobar la validación de las credenciales y la generación del token JWT.

**Evidencia:** `evidencia_login.png`

El resultado de la prueba fue satisfactorio, obteniendo un código de respuesta HTTP 200 y el mensaje "Login exitoso".

### 3.4 Evidencia de consulta de fichas

El sistema dispone de una ruta para consultar las fichas registradas mediante:

`GET /api/fichas`

Esta operación permite obtener la información almacenada en la base de datos mediante la API.

**Evidencia:** `evidencia_consulta_fichas.png`

El resultado de la prueba fue satisfactorio, obteniendo un código de respuesta HTTP 200 y mostrando las fichas registradas en el sistema.

### 3.5 Evidencia de creación de fichas

El sistema dispone de una ruta para registrar nuevas fichas mediante:

`POST /api/fichas`

Esta operación permite enviar información al backend para su procesamiento y almacenamiento.

**Evidencia:** `evidencia_creacion_ficha.png`

El resultado de la prueba fue satisfactorio, obteniendo un código de respuesta HTTP 201 (Created) y registrando correctamente la nueva ficha.


## 4. Resultados de las Pruebas

Las pruebas realizadas permitieron verificar el funcionamiento de los principales componentes del sistema.

* El backend pudo ejecutarse correctamente.
* Se verificó la conexión con la base de datos MySQL.
* Se comprobó el funcionamiento del proceso de autenticación.
* Se verificó la generación del token JWT.
* Se comprobó la respuesta HTTP 200 del proceso de inicio de sesión.
* Se verificó la comunicación entre los componentes del sistema.

Las pruebas de consulta y creación de fichas serán complementadas con sus respectivas evidencias.

## 5. Conclusiones

El ambiente de desarrollo y pruebas permitió comprobar el funcionamiento de los principales componentes del sistema.

Las herramientas utilizadas facilitaron el desarrollo, la ejecución y la verificación de la aplicación.

Las pruebas realizadas permitieron comprobar la integración entre el frontend, el backend y la base de datos MySQL.

En conclusión, el proyecto cuenta con un ambiente de desarrollo y pruebas que permite ejecutar, verificar y validar el funcionamiento de sus principales componentes.
