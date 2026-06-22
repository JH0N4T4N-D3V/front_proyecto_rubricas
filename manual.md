# Manual de Usuario: Proyecto Rúbricas

## 1. Introducción

Este documento proporciona las instrucciones detalladas para la instalación, configuración y ejecución del proyecto "Rúbricas". El sistema está diseñado para la gestión y evaluación de rúbricas académicas, facilitando los procesos de calificación para docentes y ofreciendo un seguimiento claro del desempeño para los estudiantes.

## 2. Requisitos Previos

Antes de comenzar, asegúrese de tener instalado el siguiente software en su sistema:

*   **Node.js:** Se recomienda la versión LTS (Long Term Support) más reciente. Node.js incluye **npm** (Node Package Manager), que es necesario para gestionar las dependencias del proyecto.
    *   Puede descargarlo desde [nodejs.org](https://nodejs.org/).

## 3. Instalación

Siga estos pasos para instalar y configurar el entorno de desarrollo del proyecto:

1.  **Clonar/Descargar el Repositorio:** Asegúrese de tener todos los archivos del proyecto en su máquina local.

2.  **Navegar al Directorio del Proyecto:** Abra una terminal o línea de comandos y navegue hasta la carpeta raíz del proyecto.
    ```bash
    cd rubricas-login
    ```

3.  **Instalar Dependencias:** Una vez en el directorio correcto, ejecute el siguiente comando para instalar todas las dependencias necesarias definidas en el archivo `package.json`.
    ```bash
    npm install
    ```
    Este comando descargará todas las librerías y herramientas que el proyecto necesita para funcionar.

## 4. Ejecución

Una vez que la instalación se haya completado, puede iniciar la aplicación en modo de desarrollo.

1.  **Iniciar el Servidor Local:** Ejecute el siguiente comando en su terminal:
    ```bash
    npm run dev
    ```
2.  **Acceder a la Aplicación:** Este comando iniciará un servidor de desarrollo local. Abra su navegador web y vaya a la dirección que aparece en la terminal (generalmente `http://localhost:5173`).

La aplicación se ejecutará en modo de desarrollo, lo que significa que se recargará automáticamente cada vez que realice cambios en el código fuente.

## 5. Estructura del Proyecto

El proyecto está organizado de la siguiente manera para facilitar el desarrollo y mantenimiento:

*   **`/public`**: Contiene los archivos estáticos públicos.
*   **`/src`**: Contiene el código fuente principal de la aplicación.
    *   **`/assets`**: Imágenes, logos y otros recursos estáticos.
    *   **`/components`**: Componentes reutilizables de React (ej. botones, modales, tablas).
    *   **`/data`**: Archivos con datos de ejemplo o mocks para el desarrollo.
    *   **`/pages`**: Componentes que representan las páginas completas de la aplicación (ej. Login, Dashboard).
    *   **`/utils`**: Funciones de utilidad (ej. generador de PDF).
    *   **`main.jsx`**: El punto de entrada principal de la aplicación.
    *   **`App.jsx`**: El componente raíz que define las rutas de la aplicación.
