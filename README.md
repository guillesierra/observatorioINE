# Observatorio INE

Proyecto web modular, sin framework y sin dependencias externas, para explorar módulos temáticos del INE usando solo la API JSON oficial.

## Requisitos

- Node.js 16 o superior
- Python 3 disponible en el sistema para construir y validar la base SQLite local

## Scripts

- `npm run dev`
  Levanta un servidor estático local en `http://localhost:3000`

- `npm run fetch:initial`
  Ejecuta el fetch inicial multitemático, genera JSON intermedio, snapshot público en `src/generated/` y puebla `data/observatory.sqlite`

- `npm run fetch:strict`
  Igual que el fetch inicial, pero falla en cuanto un dataset da error de carga o extracción

- `npm run build`
  Genera una copia lista para desplegar en `dist/`

- `npm run validate:data`
  Comprueba que JSON, snapshot JS y SQLite tengan conteos coherentes

- `npm run refresh:data`
  Ejecuta `fetch:initial` y después recompone `dist/`

- `npm run preview`
  Sirve el contenido de `dist/` en `http://localhost:4173`

## Estructura

- `index.html`
  Shell de la página y puntos de montaje de portada, módulos padre y submódulos

- `styles/`
  Estilos separados por capas (`base`, `layout`, `components`)

- `src/config/`
  Constantes de la API del INE

- `src/config/navigation.js`
  Árbol de módulos padre y submódulos de toda la navegación temática

- `src/services/`
  Acceso a la API, resolución de filtros/metadatos y caché persistente ligera

- `src/utils/`
  Formateadores y utilidades reutilizables

- `src/app/`
  Navegación global, plantillas de portada/módulos padre y orquestación principal

- `src/modules/`
  Módulos analíticos por área. La primera implementación completa está en `src/modules/ipc/`

- `scripts/`
  Servidor local, build estático y canalización de fetch/SQLite/validación sin dependencias externas

- `data/`
  Artefactos locales generados por la ingesta inicial (`initial-fetch-metrics.json`, `synthesis-analysis.json`, `observatory.sqlite`)

- `src/generated/`
  Snapshots públicos listos para consumo desde la web estática

## Despliegue

El build deja una web estática en `dist/`, así que puedes servirla después desde:

- Nginx
- Apache
- un contenedor estático
- cualquier hosting de archivos estáticos

## Niveles de navegación

- `#home`
  Portada general con todos los módulos padre

- `#modulo-padre`
  Vista padre del área, con sus submódulos

- `#modulo-padre/submodulo`
  Vista específica del submódulo

En las vistas internas aparece un subheader general que permite volver a la portada o subir al módulo padre.

## Cómo añadir un submódulo nuevo

1. Declara la pestaña o subpestaña en `src/config/navigation.js`
2. Crea su carpeta en `src/modules/`
3. Añade su servicio de datos en `src/modules/<modulo>/service.js`
4. Añade análisis y render en `src/modules/<modulo>/`
5. Registra el módulo conectado en `src/modules/index.js`
6. Marca la subpestaña como conectada en `src/config/navigation.js`

## Pipeline de síntesis estadística

1. `npm run fetch:initial`
2. Se descargan datasets cuantitativos ya conectados al observatorio
3. Se normalizan territorios y se generan métricas reutilizables
4. Se calculan correlaciones, ejes latentes y anomalías territoriales
5. Se persisten artefactos en JSON, módulo generado y SQLite
6. Se valida que los conteos entre artefactos coincidan

La web no lee SQLite directamente desde navegador. Consume el snapshot generado en `src/generated/synthesis-dataset.js`, derivado de esa base local.

## Estado actual

- La navegación temática ya está conectada
- `Síntesis estadística` usa una base inicial multitemática en lugar de un cruce manual de dos módulos
- La SQLite local guarda métricas, features analíticas, relaciones, perfiles territoriales y salud de ingesta
