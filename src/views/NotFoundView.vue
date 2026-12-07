<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowLeft, Sparkles } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/fusion', label: 'Fusión' },
  { to: '/sincronia', label: 'Sincronía' },
  { to: '/xyz', label: 'Xyz' },
  { to: '/pendulo', label: 'Péndulo' },
  { to: '/link', label: 'Link' },
]
</script>

<template>
  <section class="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6">
    <span
      class="grid size-16 place-items-center rounded-2xl border border-primary/30 bg-primary/10 text-primary"
    >
      <Sparkles class="size-7" />
    </span>
    <p class="eyebrow mt-8">Carta no encontrada</p>
    <h1 class="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
      Esta jugada no existe
    </h1>
    <p class="mt-4 max-w-md text-muted-foreground">
      La página que buscas no está en el campo. Vuelve al inicio y elige uno de los métodos de
      invocación disponibles.
    </p>
    <Button as-child size="lg" class="mt-8">
      <RouterLink to="/">
        <ArrowLeft />
        Volver al inicio
      </RouterLink>
    </Button>
    <div class="mt-8 flex flex-wrap justify-center gap-2 text-sm">
      <RouterLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="rounded-full border border-border px-3 py-1 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
      >
        {{ link.label }}
      </RouterLink>
    </div>
  </section>
</template>
