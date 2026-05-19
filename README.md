# App Publicaciones

Aplicación Ionic + Angular para crear y administrar avisos comunitarios de la comunidad **Peor es Nada**.

## Funcionalidades

- Listado de publicaciones con imagen, título y fecha.
- Formulario para crear publicaciones.
- Validación de campos obligatorios.
- Captura de fotografía con Capacitor Camera.
- Persistencia local con Capacitor Preferences.
- Confirmación de eliminación mediante modal.
- Pipe personalizado para formatear la fecha.

## Requisitos

- Node.js instalado.
- npm instalado.

## Instalación

```bash
npm install
```

## Ejecución en navegador

```bash
npm start
```

Luego abrir:

```text
http://localhost:4200
```

## Construcción

```bash
npm run build
```

El resultado se genera en la carpeta `www/`.

## Tecnologías utilizadas

- Ionic + Angular
- Capacitor Camera
- Capacitor Preferences
- TypeScript

## Notas

La cámara en navegador requiere permisos del navegador y funciona mejor en `localhost` o HTTPS. Durante desarrollo puede aparecer una advertencia de Vite relacionada con imports dinámicos internos de Ionic/PWA Elements; no impide ejecutar ni compilar la aplicación.
