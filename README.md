# 🚀 Qoritum | Transformación Digital

Qoritum es una plataforma de consultoría IT de alto rendimiento diseñada para optimizar procesos empresariales mediante soluciones digitales a medida. Construida con un stack moderno, prioriza la velocidad, la experiencia de usuario (UX) y una arquitectura escalable.

---

## 🛠️ Tech Stack

Este proyecto utiliza las herramientas más potentes del ecosistema web actual:

| Categoría | Tecnología |
|---|---|
| Framework | Astro 6.0 (Arquitectura de Islas) |
| Frontend | React & TypeScript |
| Estilos | Tailwind CSS |
| Animaciones | Framer Motion |
| Iconografía | Lucide React |
| Backend / API | Resend |
| Despliegue | Vercel |

---

## ✨ Características Principales

- ⚡ **Carga Ultra Rápida** — Optimización de imágenes mediante `astro:assets` y generación de sitios estáticos (SSG).
- 📱 **Diseño Responsive** — Experiencia fluida en dispositivos móviles, tablets y desktop.
- 🎭 **Animaciones Fluidas** — Transiciones de página con `View Transitions API` y microinteracciones con Framer Motion.
- 📧 **Formulario de Contacto** — Integración completa con API para recepción de leads.
- 📂 **Arquitectura Limpia** — Organización por features y uso de alias de rutas (`@images`, `@components`) para un desarrollo escalable.

---

## 🚀 Instalación y Desarrollo

Sigue estos pasos para levantar el proyecto localmente:

### 1. Clonar el repositorio

```bash
git clone https://github.com/AngelSt7/qoritum.git
cd qoritum
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz y añade tus credenciales:

```env
RESEND_API_KEY=re_your_api_key_here
```

### 4. Iniciar servidor de desarrollo

```bash
npm run dev
```

Accede a `http://localhost:4321` en tu navegador.

---

## 🏗️ Estructura del Proyecto

```plaintext
/
├── public/              # Assets estáticos (Favicon, OG Images)
├── src/
│   ├── assets/          # Imágenes y recursos optimizados
│   ├── features/        # Lógica de negocio dividida por componentes (Home, Shared, etc.)
│   ├── layouts/         # Plantillas maestras de la página
│   ├── pages/           # Rutas del sitio (Astro routing)
│   └── styles/          # Estilos globales y configuraciones de Tailwind
├── astro.config.mjs     # Configuración de Astro y Adaptadores
└── tsconfig.json        # Configuración de TypeScript y Alias
```

---

## 🚢 Despliegue

El proyecto está configurado para desplegarse automáticamente en **Vercel** mediante el adaptador oficial de Astro. Cada push a la rama `master` dispara un nuevo build.

Para generar un build local:

```bash
npm run build
npm run preview
```