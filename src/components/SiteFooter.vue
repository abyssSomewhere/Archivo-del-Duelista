<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Sparkles } from 'lucide-vue-next'

const summons = [
  { to: '/fusion', label: 'Invocación por Fusión' },
  { to: '/sincronia', label: 'Invocación por Sincronía' },
  { to: '/xyz', label: 'Invocación Xyz' },
  { to: '/pendulo', label: 'Invocación por Péndulo' },
  { to: '/link', label: 'Invocación por Link' },
]
</script>

<template>
  <footer class="relative mt-24 border-t border-white/[0.06]">
    <div
      class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8"
    >
      <div>
        <div class="flex items-center gap-3">
          <span
            class="grid size-9 place-items-center rounded-lg border border-primary/40 bg-primary/10 text-primary"
          >
            <Sparkles class="size-4" />
          </span>
          <div>
            <p class="font-display text-sm font-bold tracking-[0.14em]">ARCHIVO DEL DUELISTA</p>
            <p class="text-xs text-muted-foreground">Aprende el juego, domina el duelo.</p>
          </div>
        </div>
        <p class="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Una guía independiente para entender las reglas fundamentales de Yu-Gi-Oh! y los cinco
          métodos de invocación del Extra Deck.
        </p>
      </div>

      <div>
        <p class="eyebrow mb-4">Invocaciones</p>
        <ul class="space-y-2.5">
          <li v-for="summon in summons" :key="summon.to">
            <RouterLink
              :to="summon.to"
              class="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {{ summon.label }}
            </RouterLink>
          </li>
        </ul>
      </div>

      <div>
        <p class="eyebrow mb-4">En esta guía</p>
        <ul class="space-y-2.5 text-sm text-muted-foreground">
          <li>
            <RouterLink to="/#fundamentos" class="transition-colors hover:text-primary"
              >Reglas fundamentales</RouterLink
            >
          </li>
          <li>
            <RouterLink to="/#campo" class="transition-colors hover:text-primary"
              >Anatomía del campo</RouterLink
            >
          </li>
          <li>
            <RouterLink to="/#turno" class="transition-colors hover:text-primary"
              >Fases del turno</RouterLink
            >
          </li>
          <li>
            <RouterLink to="/#combate" class="transition-colors hover:text-primary"
              >Combate</RouterLink
            >
          </li>
          <li>
            <RouterLink to="/#invocaciones" class="transition-colors hover:text-primary"
              >Métodos de invocación</RouterLink
            >
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/[0.06]">
      <div
        class="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
      >
        <p>Contenido educativo no oficial. Yu-Gi-Oh! es una marca de Konami.</p>
        <p>Hecho para nuevos duelistas. Sin afiliación con Konami.</p>
      </div>
    </div>
  </footer>
</template>
