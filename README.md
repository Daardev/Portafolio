# Portfolio Web - Darwin Muñoz Arce

Portafolio one-page desarrollado con un enfoque liviano, mantenible y orientado a una experiencia visual distintiva. El proyecto combina `Vanilla JavaScript`, `Handlebars`, `Vite`, `Tailwind CSS v4` y una capa de `CSS custom` para resolver una interfaz oscura con una iluminación dinámica basada en una ampolleta oscilante.

## Demo

- Sitio en producción: [portafolio-iota-lyart-13.vercel.app](https://portafolio-iota-lyart-13.vercel.app/)
- Repositorio: [github.com/Daardev/Portafolio](https://github.com/Daardev/Portafolio)

## Stack

![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111)
![Handlebars](https://img.shields.io/badge/Handlebars-E34F26?style=for-the-badge&logo=handlebarsdotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-111111?style=for-the-badge&logo=vercel&logoColor=white)
![Resend](https://img.shields.io/badge/Resend-000000?style=for-the-badge&logo=resend&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

## Qué hace este proyecto

- Presenta un portafolio profesional en formato one-page.
- Renderiza contenido con Handlebars a partir de una fuente declarativa única.
- Mantiene la interactividad en JavaScript vanilla, sin framework frontend.
- Incluye un formulario de contacto funcional mediante función serverless.
- Está preparado para despliegue en Vercel.

## Arquitectura

El proyecto está organizado para separar contenido, presentación, comportamiento e integración:

```text
proyecto-base/
├── api/
│   └── contact.js
├── public/
│   ├── img/
│   └── stack-icons.svg
├── scripts/
│   ├── handlebars/
│   │   └── engine.mjs
│   ├── generate-stack-icons.mjs
│   └── test.mjs
├── src/
│   ├── content/
│   │   └── site-content.mjs
│   ├── scenes/
│   │   └── flashlightScene.js
│   ├── styles/
│   │   └── main.css
│   ├── templates/
│   │   └── partials/
│   │       ├── layouts/
│   │       ├── pages/
│   │       ├── sections/
│   │       └── ui/
│   └── main.js
├── index.html
├── vite.config.mjs
└── vercel.json
```

### Decisiones clave

- `src/content/site-content.mjs` concentra el contenido editable del sitio.
- `index.html` funciona como plantilla de entrada renderizada por Vite.
- `src/templates/partials/` agrupa layout, páginas, secciones y componentes HBS.
- `src/main.js` inicializa la interactividad principal.
- `api/contact.js` resuelve el envío del formulario con validación básica y soporte para Resend.

## Desafíos técnicos del portfolio

### Iluminación dinámica de la ampolleta con CSS

Uno de los desafíos más importantes fue construir la atmósfera visual del hero sin depender de librerías 3D pesadas. La solución final se resolvió con `CSS puro` y `JavaScript vanilla`:

- La ampolleta cuelga en una capa fija y oscila de forma continua.
- La posición visual de la luz se sincroniza con el movimiento real de la ampolleta.
- El halo de iluminación se compone con gradientes radiales, blur y capas de oscuridad.
- La intensidad y el comportamiento visual se ajustan de forma distinta entre desktop y mobile.
- El contenido se mantiene casi oscuro, haciendo que la ampolleta actúe como fuente principal de luz.

Este enfoque permitió conservar una estética cinematográfica y, al mismo tiempo, mantener el proyecto liviano y más fácil de mantener que una implementación con Three.js para este caso específico.

### Render declarativo con Handlebars

Otro punto importante fue evitar mezclar contenido con lógica JS. Para eso, el sitio se apoya en una fuente de contenido única y en parciales Handlebars reutilizables, lo que facilita:

- editar textos y proyectos sin tocar la estructura visual,
- mantener una arquitectura simple,
- escalar el portafolio con nuevas secciones o proyectos.

### Contacto funcional sin backend complejo

El formulario se resolvió con una función serverless compatible con Vercel, lo que permite:

- validación básica del payload,
- protección simple anti-spam mediante honeypot,
- envío real de correos con Resend,
- una integración ligera y fácil de desplegar.

## Instalación local

```bash
npm install
npm run dev
```

El proyecto quedará disponible en `http://localhost:5173`.

## Scripts disponibles

```bash
npm run dev
npm run build
npm run preview
npm run test
npm run validate
npm run icons:build
```

## Variables de entorno

Para habilitar el formulario de contacto:

```env
RESEND_API_KEY=
CONTACT_FROM_EMAIL=
CONTACT_TO_EMAIL=
```

La referencia base está en [`.env.example`](c:\Users\darwi\Desktop\Bootcamp\m9\portfolio\proyecto-base\.env.example).

## Validación técnica

El proyecto incluye una validación mínima en `scripts/test.mjs` para comprobar:

- render de la plantilla principal,
- integridad de assets referenciados,
- existencia de los iconos usados en el sprite,
- consistencia básica del sitio antes de build.

## Autor

**Darwin Muñoz Arce**

- GitHub: [github.com/Daardev](https://github.com/Daardev)
- LinkedIn: [linkedin.com/in/darwin-munoz-arce](https://www.linkedin.com/in/darwin-munoz-arce)

