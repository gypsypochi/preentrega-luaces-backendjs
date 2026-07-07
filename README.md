# LUACES MICAELA NATALIA - TALENTO TECH, CURSO BACKEND NODE JS

# Proyecto Final - Gestión de Productos

Proyecto realizado con **Node.js** utilizando **Express**, **ESModules**, **Firebase Firestore** y **JSON Web Token (JWT)** para gestionar productos mediante una API REST protegida. Además, el proyecto mantiene un CLI funcional para realizar operaciones desde la terminal.

---

# Tecnologías utilizadas

- Node.js
- JavaScript
- ESModules
- Express
- Firebase Admin
- Firestore
- JSON Web Token (JWT)
- dotenv
- cors
- body-parser

---

# Instalación

1. Clonar o descargar el proyecto.

2. Instalar las dependencias:

```bash
npm install
```

3. Crear un archivo `.env` en la raíz del proyecto utilizando como referencia el archivo `.env.example`.

4. Iniciar el servidor:

```bash
npm start
```

---

# Variables de entorno

El proyecto utiliza las siguientes variables:

```env
PORT=3000
JWT_SECRET=clave_super_secreta
JWT_EXPIRES_IN=1h
ADMIN_EMAIL=admin@test.com
ADMIN_PASSWORD=123456
GOOGLE_APPLICATION_CREDENTIALS=./firebase-key.json
FIREBASE_PROJECT_ID=
```

---

# Scripts disponibles

## Iniciar el servidor

```bash
npm start
```

---

## Ejecutar en modo desarrollo

```bash
npm run dev
```

---

## Ejecutar el CLI

```bash
npm run cli
```

---

# Endpoints disponibles

## Health Check

```http
GET /
```

---

## Login

```http
POST /auth/login
```

---

## Obtener todos los productos

```http
GET /api/products
```

---

## Obtener un producto por ID

```http
GET /api/products/:id
```

---

## Crear un producto

```http
POST /api/products/create
```

---

## Eliminar un producto

```http
DELETE /api/products/:id
```

---

# Comandos disponibles (CLI)

## Obtener todos los productos

```bash
npm run cli GET products
```

---

## Obtener un producto por ID

```bash
npm run cli GET products/1
```

---

## Crear un producto

```bash
npm run cli POST products T-Shirt 300 remeras
```

---

## Eliminar un producto

```bash
npm run cli DELETE products/1
```

---

# Características implementadas

- API REST desarrollada con Express.
- Autenticación mediante JWT.
- Protección de rutas mediante middleware.
- CRUD de productos utilizando Firebase Firestore.
- CLI para gestión de productos desde la terminal.
- Uso de variables de entorno con dotenv.
- Arquitectura modular utilizando:
  - Config
  - Controllers
  - Middleware
  - Models
  - Routes
  - Services
  - Utils
- Manejo básico de errores HTTP.
- Validaciones básicas para autenticación y creación de productos.

---

# Base de datos utilizada

Firebase Firestore

La aplicación utiliza **Firebase Admin** para conectarse a Firestore y almacenar la información de los productos.

---

# Autor

**LUACES MICAELA NATALIA**

Talento Tech - Curso Backend Node.js