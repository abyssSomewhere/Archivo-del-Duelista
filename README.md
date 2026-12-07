# Archivo del Duelista

Sitio web educativo para aprender las reglas básicas de Yu-Gi-Oh! y los cinco métodos de
invocación del Extra Deck: Fusión, Sincronía, Xyz, Péndulo y Link.

## Stack

- Vue 3 + TypeScript + Vite
- Vue Router
- Tailwind CSS v4
- shadcn-vue (componentes base: Button, Card, Badge, Separator)
- Lucide para iconografía

## Desarrollo

```sh
pnpm install
pnpm dev
```

## Build

```sh
pnpm build
pnpm preview
```

## Estructura

- `src/views/HomeView.vue` — reglas generales, campo, fases, combate y selector de invocaciones.
- `src/views/*View.vue` — una página por método de invocación.
- `src/components/SummonPage.vue` — plantilla compartida para las guías de invocación.
- `src/components/ui/` — componentes de shadcn-vue.
- `src/lib/types.ts` — tipos del contenido de las guías.

Contenido no oficial con fines educativos. Yu-Gi-Oh! es una marca de Konami.
