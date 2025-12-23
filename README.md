# Risk of Rain 2 - Item & Equipment Viewer

Una aplicación web que muestra todos los items y equipamiento de Risk of Rain 2 con sus descripciones y características.

## Características

- ✅ Grid de items organizados por rareza (Common, Uncommon, Legendary, Boss, Lunar, Void)
- ✅ Bordes de colores según la rareza del item:
  - ⚪ Gris (Common)
  - 🟢 Verde (Uncommon)
  - 🔴 Rojo/Naranja (Legendary)
  - 🟡 Amarillo-verde (Boss)
  - 🔵 Cyan (Lunar)
  - 🟣 Púrpura/Rosa (Void)
- ✅ Panel de detalles con descripciones formateadas
- ✅ Resaltado de palabras clave en las descripciones (heal, damage, speed, etc.)
- ✅ Números y porcentajes resaltados en naranja
- ✅ Texto entre paréntesis en cursiva
- ✅ Filtros por rareza
- ✅ Diseño 100% responsive
- ✅ Panel de detalles fijo durante el scroll

## Instalación

```bash
# Navegar a la carpeta del proyecto
cd web-app

# Instalar dependencias
pnpm install
```

## Desarrollo

```bash
# Desde la carpeta web-app
pnpm dev
```

La aplicación estará disponible en `http://localhost:5173`

## Construcción

```bash
# Construir para producción
pnpm build
```

Los archivos de producción se generarán en la carpeta `dist/`

## Estructura del Proyecto

```
web-app/
├── public/
│   └── images/          # Imágenes de los items (146 imágenes PNG)
├── src/
│   ├── App.jsx          # Componente principal con toda la lógica
│   ├── App.css          # Estilos del layout y componentes
│   ├── main.jsx         # Punto de entrada de React
│   └── index.css        # Estilos globales
├── package.json
└── vite.config.js       # Configuración de Vite
```

## Tecnologías

- React 19
- Vite
- pnpm
- CSS3
