# ACTA DE PRUEBAS Y ACEPTACIÓN DEL SISTEMA

## 1. Información general

**Nombre del proyecto:** Sistema de Gestión de Fichas
**Tipo de aplicación:** Aplicación web
**Tecnologías principales:** Node.js, Express, Vite y MySQL
**Repositorio:** GitHub
**Fecha de pruebas:** 26 de agosto de 2026

---

## 2. Objetivo

El presente documento tiene como objetivo dejar constancia de las pruebas realizadas al sistema, verificando el funcionamiento de sus principales componentes y la integración entre el frontend, backend y base de datos.

---

## 3. Aplicaciones y herramientas utilizadas para las pruebas

Durante el proceso de pruebas se utilizaron las siguientes herramientas:

* Visual Studio Code para la ejecución y revisión del código.
* Node.js y Express para la ejecución del servidor backend.
* MySQL para el almacenamiento y consulta de la información.
* Laragon para la administración del servicio MySQL en el entorno local.
* PowerShell para la ejecución de pruebas mediante solicitudes HTTP.
* Git y GitHub para el control de versiones del proyecto.

---

## 4. Pruebas realizadas

### 4.1 Prueba de ejecución del servidor

**Prueba:** Inicio del servidor backend.

**Resultado esperado:** El servidor debe iniciar correctamente y quedar disponible en el puerto 3000.

**Resultado obtenido:** El servidor inició correctamente y mostró el mensaje de servidor levantado en el puerto 3000.

**Estado:** APROBADA.

**Evidencia:** `evidencia_servidor.png`

---

### 4.2 Prueba de conexión con MySQL

**Prueba:** Conexión del backend con la base de datos MySQL.

**Resultado esperado:** El sistema debe establecer correctamente la conexión con MySQL.

**Resultado obtenido:** La conexión con MySQL fue establecida correctamente y se verificó la existencia de las tablas utilizadas por el sistema.

**Estado:** APROBADA.

**Evidencia:** `evidencia_base_datos.png`

---

### 4.3 Prueba de autenticación

**Prueba:** Inicio de sesión mediante el endpoint `POST /api/auth/login`.

**Resultado esperado:** El sistema debe validar las credenciales y generar un token JWT cuando sean correctas.

**Resultado obtenido:** El inicio de sesión fue exitoso y el sistema generó correctamente un token JWT.

**Código de respuesta:** HTTP 200.

**Estado:** APROBADA.

**Evidencia:** `evidencia_login.png`

---

### 4.4 Prueba de consulta de fichas

**Prueba:** Consulta de fichas mediante el endpoint `GET /api/fichas`.

**Resultado esperado:** El sistema debe validar el token de autenticación y permitir consultar las fichas registradas.

**Resultado obtenido:** La solicitud fue procesada correctamente y se obtuvieron los registros almacenados en la base de datos.

**Código de respuesta:** HTTP 200.

**Estado:** APROBADA.

**Evidencia:** `evidencia_consulta_fichas.png`

---

### 4.5 Prueba de creación de fichas

**Prueba:** Creación de una nueva ficha mediante el endpoint `POST /api/fichas`.

**Resultado esperado:** El sistema debe recibir los datos y registrar correctamente una nueva ficha en la base de datos.

**Resultado obtenido:** La ficha fue creada correctamente y el sistema devolvió la información del nuevo registro.

**Código de respuesta:** HTTP 201 Created.

**Estado:** APROBADA.

**Evidencia:** `evidencia_creacion_ficha.png`

---

## 5. Resultado general de las pruebas

Las pruebas realizadas permitieron verificar el funcionamiento de los principales componentes del sistema.

| Prueba                 | Resultado | Estado   |
| ---------------------- | --------- | -------- |
| Ejecución del servidor | Correcta  | APROBADA |
| Conexión con MySQL     | Correcta  | APROBADA |
| Autenticación          | HTTP 200  | APROBADA |
| Consulta de fichas     | HTTP 200  | APROBADA |
| Creación de fichas     | HTTP 201  | APROBADA |

---

## 6. Aceptación del sistema

De acuerdo con las pruebas realizadas, se verificó el funcionamiento de los componentes principales del sistema y la comunicación entre el backend, la base de datos y los servicios de la aplicación.

Los resultados obtenidos fueron satisfactorios y las pruebas definidas fueron aprobadas.

Por lo anterior, el sistema se considera **APROBADO para efectos de las pruebas realizadas y aceptación de los componentes evaluados**.

---

## 7. Evidencias

Como soporte del proceso de pruebas se incluyen las siguientes evidencias:

* `evidencia_servidor.png`
* `evidencia_base_datos.png`
* `evidencia_login.png`
* `evidencia_consulta_fichas.png`
* `evidencia_creacion_ficha.png`
* `evidencia_control_de_versiones.png`

---

## 8. Observaciones

Durante el proceso de desarrollo y pruebas se realizaron ajustes de configuración y correcciones para garantizar la correcta comunicación entre el backend y la base de datos.

Finalmente, se verificó el funcionamiento de las operaciones principales evaluadas y se obtuvieron resultados satisfactorios.

---

## 9. Cierre

Con la ejecución de las pruebas descritas y la verificación de sus resultados, se da por finalizado el proceso de pruebas correspondiente a los componentes evaluados del sistema.

**Resultado final: APROBADO.**
