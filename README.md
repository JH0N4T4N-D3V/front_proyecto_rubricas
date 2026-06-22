# Rúbricas Login

Aplicación web (SPA) construida con **React 18 + Vite + Tailwind CSS** para la gestión de rúbricas de evaluación.

---

## 🚀 Cómo ejecutar el proyecto (con Docker)

Es la forma **recomendada**. No necesitas instalar Node ni npm: Docker se encarga de compilar y servir todo.

### Requisitos previos
- [Docker Desktop](https://www.docker.com/products/docker-desktop) instalado y en ejecución (incluye Docker y Docker Compose).

### Pasos

```bash
# 1. Clonar el repositorio (o copiar la carpeta del proyecto)
git clone <url-del-repo>
cd rubricas-login

# 2. Construir y levantar el contenedor
docker compose up -d --build

# 3. Abrir en el navegador
#    http://localhost:8080
```

### Comandos útiles

| Acción | Comando |
|--------|---------|
| Levantar (reconstruyendo si hay cambios) | `docker compose up -d --build` |
| Ver logs en vivo | `docker compose logs -f` |
| Detener y eliminar el contenedor | `docker compose down` |
| Ver estado del contenedor | `docker compose ps` |

> **Nota:** El primer `build` tarda un poco más porque descarga las imágenes base de Node y nginx. Las siguientes ejecuciones son mucho más rápidas gracias a la caché.

> **¿Puerto ocupado?** Si el `8080` ya está en uso en tu máquina, cámbialo en `docker-compose.yml` (la parte izquierda de `"8080:80"`, por ejemplo `"3000:80"`).

---

## 🛠️ Cómo ejecutar el proyecto (sin Docker, para desarrollo)

Si prefieres trabajar en local con recarga en caliente (hot reload):

### Requisitos previos
- [Node.js](https://nodejs.org/) 20 o superior (incluye npm).

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar el servidor de desarrollo
npm run dev
#    Abre la URL que aparece en consola (normalmente http://localhost:5173)
```

### Scripts disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Servidor de desarrollo con hot reload |
| `npm run build` | Compila la app para producción (carpeta `dist/`) |
| `npm run preview` | Previsualiza el build de producción en local |
| `npm run lint` | Analiza el código con ESLint |

---

## 🧱 Stack tecnológico

- **React 18** — librería de UI
- **Vite** — bundler y servidor de desarrollo
- **Tailwind CSS** — estilos
- **React Router** — enrutado de la SPA
- **Docker + nginx** — empaquetado y despliegue

---

## 📦 Estructura del despliegue Docker

El despliegue usa un **build multi-stage**:

1. **Etapa de build:** usa `node:20-alpine`, instala dependencias y ejecuta `npm run build`.
2. **Etapa de producción:** usa `nginx:1.27-alpine` para servir los archivos estáticos compilados.

La configuración de nginx (`nginx.conf`) incluye el *fallback* a `index.html`, necesario para que **React Router** maneje correctamente las rutas de la SPA.
