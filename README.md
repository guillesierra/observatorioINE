# Observatorio INE

Aplicación web estática, modular y sin framework para explorar indicadores del INE usando la API JSON oficial.

## Requisitos

- Node.js `>=16`
- Python 3 (solo para flujo de datos y validación de artefactos)

## Arranque rápido

```bash
npm run dev
```

Servidor local en `http://localhost:3000`.

## Scripts disponibles

- `npm run dev`: sirve la raíz del proyecto en `3000`.
- `npm run start`: alias de `dev`.
- `npm run fetch:initial`: ingesta multitemática inicial y generación de artefactos.
- `npm run fetch:strict`: igual que `fetch:initial`, pero falla al primer dataset con error.
- `npm run validate:data`: valida coherencia entre JSON, snapshot JS y SQLite.
- `npm run refresh:data`: ejecuta `fetch:initial` y luego `build`.
- `npm run build`: genera versión estática en `dist/`.
- `npm run preview`: sirve `dist/` en `http://localhost:4173`.

## Flujo de datos (síntesis)

1. `fetch:initial` descarga y normaliza datasets conectados.
2. Se calculan métricas, relaciones, ejes y anomalías territoriales.
3. Se escriben artefactos locales en `data/` y snapshot web en `src/generated/synthesis-dataset.js`.
4. `validate:data` comprueba consistencia entre artefactos.

Nota: la app en navegador no lee SQLite directamente; consume el snapshot generado en `src/generated/`.

## Estructura del proyecto

- `index.html`: shell principal y puntos de montaje de vistas.
- `styles/`: capas de estilo (`base`, `layout`, `components`, `main`).
- `src/main.js`: bootstrap de la aplicación.
- `src/app/`: navegación, plantillas de portada y render global.
- `src/config/`: constantes del INE y árbol de navegación.
- `src/modules/`: módulos temáticos (servicio, análisis y render por submódulo).
- `src/services/`: acceso a API y soporte de cache.
- `src/generated/`: snapshot generado para consumo en frontend.
- `scripts/`: servidor local, build y pipeline de datos.
- `data/`: artefactos locales de ingesta (no consumidos directamente por la web).

## Navegación de la app

- `#home`: portada general.
- `#<modulo-padre>`: vista padre.
- `#<modulo-padre>/<submodulo>`: vista específica.

## Añadir un submódulo

1. Declarar entrada en `src/config/navigation.js`.
2. Crear carpeta en `src/modules/<modulo>/`.
3. Implementar `service.js` (carga/preparación de datos).
4. Implementar `analysis.js` y `render.js`.
5. Registrar el módulo en `src/modules/index.js`.

## Despliegue

`npm run build` deja una web estática en `dist/` lista para servir con Nginx, Apache o cualquier hosting de estáticos.
