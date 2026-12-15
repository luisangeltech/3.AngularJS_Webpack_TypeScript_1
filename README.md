# AngularJS + TypeScript + Webpack

Aplicación cliente de ejemplo con AngularJS, TypeScript, UI-Router y Bootstrap. La pantalla de inicio consulta una lista pública de Pokémon desde GitHub.

> Aunque MongoDB aparece en el nombre histórico del repositorio, aquí no hay servidor ni conexión a MongoDB: los datos se obtienen directamente de un archivo JSON público. La aplicación requiere conexión a Internet para cargar la lista.

## Tecnologías relevantes

- **AngularJS LTS** (`@brickhouse-tech/angular-lts@^1.10.16` bajo el alias `angular`)
- **TypeScript `^5.9.3`**, **`ts-loader ^9.6.2`**, `@types/angular` y `@types/angular-ui-router`
- **UI-Router (`@uirouter/angularjs ^1.1.2`)**
- **Bootstrap `^5.3.9`**
- **Webpack `^5.113.0`**, **webpack-cli `^7.3.3`**, **webpack-dev-server `^6.3.0`**, `mini-css-extract-plugin`, `css-loader` y `style-loader`
- **Node.js `>=22.15`** y pruebas con `node --test`

## Requisitos

- Node.js 22.15 o posterior
- npm

## Instalación y comandos

```bash
npm ci
npm start          # Servidor local: http://localhost:9002
npm run build-dev  # Bundle de desarrollo
npm run build-prod # Bundle optimizado para producción
npm test           # Pruebas automatizadas de compilación
npm run audit      # Auditoría de dependencias
```

El servidor de desarrollo escucha solo en la máquina local. Para producción, publica el contenido de `dist/` con un servidor web; no despliegues el servidor de desarrollo de Webpack.

## Estructura

```text
app/
  app.ts                      # Arranque y rutas principales
  app.component.ts            # Componente raíz
  app.component.html          # Navegación y vista de rutas
  home/                       # Pantalla de inicio
  assets.d.ts                 # Tipos de plantillas HTML
dist/                         # Archivos generados por Webpack
webpack.config.js             # Compilación y servidor local
```

AngularJS oficial terminó su soporte. El paquete `angular` apunta a la bifurcación comunitaria [`@brickhouse-tech/angular-lts`](https://github.com/brickhouse-tech/angular.js), que conserva su API e incorpora parches de seguridad conocidos. Es un proyecto de terceros, no soporte oficial de Google.
