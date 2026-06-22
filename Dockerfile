# ===== Etapa 1: Build =====
FROM node:20-alpine AS build

WORKDIR /app

# Instala dependencias (capa cacheable)
COPY package.json package-lock.json ./
RUN npm ci

# Copia el resto del código y compila
COPY . .
RUN npm run build

# ===== Etapa 2: Servir con nginx =====
FROM nginx:1.27-alpine AS production

# Configuración para SPA (React Router)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copia los estáticos compilados
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
