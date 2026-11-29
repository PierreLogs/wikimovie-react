# WikiMovie — React

## Descripción

WikiMovie es un proyecto web colaborativo orientado al entretenimiento cinematográfico. 
Esta versión corresponde a la etapa de adaptación e implementación de las funcionalidades del proyecto inicial utilizando React.

El objetivo es construir una aplicación basada en componentes reutilizables, gestión de estado y una arquitectura organizada 
que permita evolucionar posteriormente hacia una solución con backend y persistencia de datos.

## Tecnologías

- React 19
- JavaScript (ES Modules)
- Vite
- CSS3
- Git
- GitHub

## Estructura del proyecto

```text
wikimovie/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── styles/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Organización del desarrollo

El proyecto se divide en tres bloques funcionales:

- **B01:** Inicio y Cartelera.
- **B02:** Buscar películas y Mi lista.
- **B03:** Entradas y Confitería, Acerca de y Contacto.

La planificación y seguimiento se realizan mediante Trello.

## Flujo de trabajo Git

- `main`: versión estable.
- `develop`: rama de integración.
- `feature/*`: ramas para desarrollar funcionalidades.

Las contribuciones se integran mediante Pull Requests dirigidos a `develop`, sujetos a revisión.

## Instalación y ejecución

Requisitos:
- Node.js
- npm

Instalar dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Generar la versión de producción:

```bash
npm run build
```

Ejecutar el análisis estático:

```bash
npm run lint
```

## Alcance

Este repositorio contiene la versión desarrollada con React y Vite. Es independiente del repositorio inicial `wikimovie-vanilla`.
