# Galería de paisajes - Actividad 2

Proyecto de Angular con dos componentes: `GaleriaComponent` y `ImagenComponent`. Las seis imágenes se cargan desde un array en TypeScript. Al pulsar una tarjeta se amplía; se cierra con el botón, con el fondo o con Esc. La rejilla es responsive.

## Requisitos para ejecutarla

- Node.js compatible con Angular 20 (recomendado Node.js 22).
- Git y una cuenta de GitHub para publicarla.

## Ejecutar en local

1. Descomprimir el ZIP.
2. Abrir una terminal dentro de `galeria-angular`.
3. Ejecutar `npm install`.
4. Ejecutar `npm start`.
5. Abrir `http://localhost:4200/`.

## Publicar con angular-cli-ghpages

1. En GitHub, crear un repositorio público llamado `galeria-angular` (vacío).
2. Desde la carpeta del proyecto, ejecutar:

   ```bash
   git init
   git add .
   git commit -m "Primera versión de la galería"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/galeria-angular.git
   git push -u origin main
   npm install
   npx ng deploy --base-href=/galeria-angular/
   ```

   `angular-cli-ghpages` ya figura como dependencia y el proyecto incluye su configuración `deploy`. Si GitHub solicita iniciar sesión, hacerlo con el mecanismo de autenticación de la propia cuenta (no incluir contraseñas ni tokens en el proyecto).

3. En GitHub → repositorio → Settings → Pages, comprobar que el origen de publicación es `Deploy from a branch`, rama `gh-pages`, carpeta `/ (root)`.
4. Abrir la URL pública final: `https://TU_USUARIO.github.io/galeria-angular/`.
5. **Sustituir el texto pendiente del enlace en la memoria PDF por la URL auténtica después de comprobar que abre la galería.**

**Estado de entrega:** código fuente preparado. El proyecto no se ha compilado aquí porque este entorno no permite descargar dependencias de npm. Tampoco se ha publicado en una cuenta ajena de GitHub. No se debe entregar una URL de ejemplo como si fuese real.

## Estructura principal

- `src/app/galeria`: lista de imágenes, apertura y cierre de la ampliación.
- `src/app/imagen`: tarjeta reutilizable con una imagen.
- `src/app/modelos`: tipo de datos `Imagen`.
- `public/imagenes`: archivos SVG originales incluidos en el proyecto.
