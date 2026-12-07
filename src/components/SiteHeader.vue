<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ChevronDown, Menu, Sparkles, X } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'

const mobileOpen = ref(false)
const summons = [
  { to: '/fusion', label: 'Fusión' },
  { to: '/sincronia', label: 'Sincronía' },
  { to: '/xyz', label: 'Xyz' },
  { to: '/pendulo', label: 'Péndulo' },
  { to: '/link', label: 'Link' },
]

const navigation = [
  { to: '/', label: 'Inicio' },
  { to: '/#fundamentos', label: 'Fundamentos' },
  { to: '/#campo', label: 'El campo' },
]

function closeMobile() {
  mobileOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-white/[0.06] bg-background/75 backdrop-blur-xl">
    <div
      class="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
    >
      <RouterLink to="/" class="group flex items-center gap-3" @click="closeMobile">
        <span
          class="relative grid size-10 place-items-center rounded-lg border border-primary/40 bg-gradient-to-br from-primary/20 to-transparent text-primary shadow-[0_0_24px_-8px_var(--primary)] transition-transform duration-300 group-hover:rotate-6"
        >
          <Sparkles class="size-5" />
          <span class="absolute inset-0 rounded-lg ring-1 ring-inset ring-white/10" />
        </span>
        <span class="flex flex-col leading-none">
          <span class="font-display text-[0.95rem] font-bold tracking-[0.16em] text-foreground">
            ARCHIVO DEL DUELISTA AMATEUR
          </span>
          <span
            class="mt-1.5 text-[0.65rem] font-medium uppercase tracking-[0.32em] text-muted-foreground"
          >
            Guía de Yu-Gi-Oh!
          </span>
        </span>
      </RouterLink>

      <nav class="hidden items-center gap-1 lg:flex">
        <RouterLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
        >
          {{ item.label }}
        </RouterLink>

        <div class="group relative">
          <button
            class="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
            type="button"
          >
            Invocaciones
            <ChevronDown
              class="size-3.5 transition-transform duration-300 group-hover:rotate-180"
            />
          </button>
          <div
            class="invisible absolute left-0 top-full w-56 translate-y-2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"
          >
            <div
              class="overflow-hidden rounded-xl border border-border bg-card/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl"
            >
              <RouterLink
                v-for="summon in summons"
                :key="summon.to"
                :to="summon.to"
                class="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
              >
                {{ summon.label }}
                <span class="size-1 rounded-full bg-primary/50" />
              </RouterLink>
            </div>
          </div>
        </div>
      </nav>

      <div class="hidden lg:block">
        <Button as-child size="sm">
          <RouterLink to="/#invocaciones">Empezar a aprender</RouterLink>
        </Button>
      </div>

      <Button
        variant="ghost"
        size="icon"
        class="lg:hidden"
        :aria-expanded="mobileOpen"
        aria-label="Abrir menú"
        @click="mobileOpen = !mobileOpen"
      >
        <X v-if="mobileOpen" class="size-5" />
        <Menu v-else class="size-5" />
      </Button>
    </div>

    <div v-if="mobileOpen" class="border-t border-white/[0.06] bg-background/95 lg:hidden">
      <div class="mx-auto space-y-1 px-4 py-4">
        <RouterLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          class="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-white/[0.05] hover:text-foreground"
          @click="closeMobile"
        >
          {{ item.label }}
        </RouterLink>
        <div class="gold-rule my-3" />
        <p class="px-3 pb-1 text-[0.65rem] font-bold uppercase tracking-[0.28em] text-primary">
          Invocaciones
        </p>
        <RouterLink
          v-for="summon in summons"
          :key="summon.to"
          :to="summon.to"
          class="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-white/[0.05] hover:text-foreground"
          @click="closeMobile"
        >
          {{ summon.label }}
        </RouterLink>
      </div>
    </div>
  </header>
</template>
