<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Lightbulb,
  Sparkles,
  TriangleAlert,
  X,
} from 'lucide-vue-next'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { SummonGuide } from '@/lib/types'

const props = defineProps<{
  guide: SummonGuide
}>()

const accentSoft = computed(() => `${props.guide.accent}1f`)
const accentSofter = computed(() => `${props.guide.accent}0d`)
</script>

<template>
  <div
    class="mx-auto w-full max-w-7xl px-4 pb-8 pt-10 sm:px-6 lg:px-8"
    :style="{ '--summon-accent': guide.accent }"
  >
    <RouterLink
      to="/#invocaciones"
      class="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
    >
      <ArrowLeft class="size-4" />
      Volver a los métodos de invocación
    </RouterLink>

    <section
      class="ornate-card relative overflow-hidden rounded-3xl border p-6 sm:p-10 lg:p-14"
      :style="{ borderColor: `${guide.accent}40` }"
    >
      <div
        class="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full blur-[90px]"
        :style="{ background: accentSoft }"
        aria-hidden="true"
      />
      <div
        class="pointer-events-none absolute -bottom-32 left-1/4 size-72 rounded-full blur-[100px]"
        :style="{ background: accentSofter }"
        aria-hidden="true"
      />

      <div class="relative grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p class="eyebrow" :style="{ color: guide.accent }">{{ guide.eyebrow }}</p>
          <h1
            class="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {{ guide.title }}
            <span
              class="block bg-clip-text text-transparent"
              :style="{
                backgroundImage: `linear-gradient(120deg, #ffffff 0%, ${guide.accent} 55%, #ffffff 130%)`,
              }"
            >
              {{ guide.highlight }}
            </span>
          </h1>
          <p class="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {{ guide.description }}
          </p>

          <div class="mt-7 flex flex-wrap gap-2">
            <Badge
              v-for="badge in guide.badges"
              :key="badge"
              variant="secondary"
              class="border-white/10"
            >
              <Sparkles class="size-3" :style="{ color: guide.accent }" />
              {{ badge }}
            </Badge>
          </div>
        </div>

        <div class="relative mx-auto w-full max-w-[15rem]">
          <div
            class="animate-float relative aspect-[2/3] overflow-hidden rounded-2xl border-2 p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]"
            :style="{
              borderColor: `${guide.accent}66`,
              background: `linear-gradient(165deg, ${accentSoft}, #100a1d 45%, #080510 100%)`,
              boxShadow: `0 30px 90px -30px ${guide.accent}80`,
            }"
          >
            <div
              class="flex items-center justify-between text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white/50"
            >
              <span>Extra Deck</span>
              <span>{{ guide.deck }}</span>
            </div>
            <div class="my-3 h-px w-full bg-white/10" />
            <div class="grid h-[70%] place-items-center">
              <div class="relative">
                <div
                  class="absolute inset-0 rounded-full blur-2xl"
                  :style="{ background: accentSoft }"
                />
                <component
                  :is="guide.icon"
                  class="relative size-20"
                  :style="{ color: guide.accent }"
                />
              </div>
            </div>
            <p
              class="text-center font-display text-sm font-semibold tracking-[0.18em] text-white/80"
            >
              INVOCACIÓN
            </p>
            <p
              class="mt-1 text-center text-[0.6rem] uppercase tracking-[0.3em]"
              :style="{ color: guide.accent }"
            >
              {{ guide.highlight }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <div class="mt-12 grid gap-8 lg:grid-cols-[1.65fr_1fr]">
      <section>
        <div class="mb-6 flex items-center gap-3">
          <span class="h-px w-8" :style="{ background: guide.accent }" />
          <h2 class="font-display text-2xl font-semibold tracking-tight">Cómo funciona</h2>
        </div>

        <ol class="relative space-y-5 border-l border-white/10 pl-6 sm:pl-8">
          <li v-for="(step, index) in guide.steps" :key="step.title" class="relative">
            <span
              class="absolute -left-[2.1rem] top-0 grid size-7 place-items-center rounded-full border bg-background text-[0.65rem] font-bold sm:-left-[2.6rem]"
              :style="{ borderColor: `${guide.accent}66`, color: guide.accent }"
            >
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <h3 class="text-base font-semibold text-foreground">{{ step.title }}</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">{{ step.text }}</p>
          </li>
        </ol>
      </section>

      <aside class="space-y-5">
        <Card class="ornate-card border-white/10">
          <CardHeader>
            <CardTitle class="flex items-center gap-2 text-base">
              <Check class="size-4" :style="{ color: guide.accent }" />
              Requisitos rápidos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul class="space-y-3">
              <li
                v-for="requirement in guide.requirements"
                :key="requirement"
                class="flex gap-3 text-sm leading-relaxed text-muted-foreground"
              >
                <span
                  class="mt-1.5 size-1.5 shrink-0 rounded-full"
                  :style="{ background: guide.accent }"
                />
                {{ requirement }}
              </li>
            </ul>
          </CardContent>
        </Card>

        <div
          class="rounded-xl border p-5"
          :style="{ borderColor: `${guide.accent}33`, background: accentSofter }"
        >
          <div
            class="flex items-center gap-2 text-sm font-semibold"
            :style="{ color: guide.accent }"
          >
            <Lightbulb class="size-4" />
            Regla de oro
          </div>
          <p class="mt-2 text-sm leading-relaxed text-muted-foreground">{{ guide.goldenRule }}</p>
        </div>
      </aside>
    </div>

    <section class="mt-16">
      <div class="mb-6 flex items-center gap-3">
        <span class="h-px w-8" :style="{ background: guide.accent }" />
        <h2 class="font-display text-2xl font-semibold tracking-tight">Reglas clave</h2>
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <Card
          v-for="(rule, index) in guide.rules"
          :key="rule.title"
          class="ornate-card border-white/[0.07] transition-colors duration-300 hover:border-white/20"
        >
          <CardHeader class="pb-3">
            <div class="flex items-center justify-between">
              <CardTitle class="text-base">{{ rule.title }}</CardTitle>
              <span class="font-display text-xs font-bold" :style="{ color: `${guide.accent}99` }">
                {{ String(index + 1).padStart(2, '0') }}
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <p class="text-sm leading-relaxed text-muted-foreground">{{ rule.text }}</p>
          </CardContent>
        </Card>
      </div>
    </section>

    <section class="mt-16">
      <div class="mb-6 flex items-center gap-3">
        <span class="h-px w-8" :style="{ background: guide.accent }" />
        <h2 class="font-display text-2xl font-semibold tracking-tight">Ejemplo de invocación</h2>
      </div>

      <Card class="ornate-card overflow-hidden border-white/10">
        <CardContent class="p-6 sm:p-8">
          <p class="text-sm font-semibold text-foreground">{{ guide.example.title }}</p>

          <div class="mt-6 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
            <div class="flex flex-1 flex-wrap items-center justify-center gap-3">
              <template v-for="(material, index) in guide.example.materials" :key="material.name">
                <div
                  v-if="index > 0"
                  class="hidden text-lg font-light text-muted-foreground sm:block"
                >
                  +
                </div>
                <div
                  class="w-36 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-center transition-transform duration-300 hover:-translate-y-1"
                >
                  <div
                    class="mx-auto mb-2 grid h-16 w-full place-items-center rounded-md border border-white/5"
                    :style="{ background: `linear-gradient(160deg, ${accentSoft}, #0b0714)` }"
                  >
                    <component :is="guide.icon" class="size-6" :style="{ color: guide.accent }" />
                  </div>
                  <p class="text-xs font-semibold leading-tight text-foreground">
                    {{ material.name }}
                  </p>
                  <p class="mt-1 text-[0.65rem] text-muted-foreground">{{ material.detail }}</p>
                  <p
                    v-if="material.kind"
                    class="mt-1.5 text-[0.6rem] font-medium uppercase tracking-wider"
                    :style="{ color: guide.accent }"
                  >
                    {{ material.kind }}
                  </p>
                </div>
              </template>
            </div>

            <ArrowRight
              class="mx-auto size-5 shrink-0 rotate-90 text-muted-foreground lg:rotate-0"
            />

            <div
              class="relative w-full rounded-lg border-2 p-4 text-center lg:w-44"
              :style="{
                borderColor: `${guide.accent}66`,
                background: `linear-gradient(165deg, ${accentSoft}, #0b0714)`,
              }"
            >
              <div class="mx-auto mb-2 grid h-20 place-items-center">
                <div class="relative">
                  <div
                    class="absolute inset-0 rounded-full blur-xl"
                    :style="{ background: accentSoft }"
                  />
                  <component
                    :is="guide.icon"
                    class="relative size-10"
                    :style="{ color: guide.accent }"
                  />
                </div>
              </div>
              <p class="text-xs font-semibold leading-tight text-foreground">
                {{ guide.example.result.name }}
              </p>
              <p class="mt-1 text-[0.65rem] text-muted-foreground">
                {{ guide.example.result.detail }}
              </p>
              <p
                v-if="guide.example.result.kind"
                class="mt-1.5 text-[0.6rem] font-medium uppercase tracking-wider"
                :style="{ color: guide.accent }"
              >
                {{ guide.example.result.kind }}
              </p>
            </div>
          </div>

          <p
            class="mt-6 border-t border-white/[0.06] pt-4 text-sm leading-relaxed text-muted-foreground"
          >
            {{ guide.example.note }}
          </p>
        </CardContent>
      </Card>
    </section>

    <section class="mt-16 grid gap-4 md:grid-cols-2">
      <Card class="border-white/[0.07] bg-card/40">
        <CardHeader class="pb-3">
          <CardTitle class="flex items-center gap-2 text-base text-foreground">
            <TriangleAlert class="size-4 text-amber-400" />
            Errores comunes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul class="space-y-3">
            <li
              v-for="mistake in guide.mistakes"
              :key="mistake"
              class="flex gap-3 text-sm leading-relaxed text-muted-foreground"
            >
              <X class="mt-0.5 size-4 shrink-0 text-red-400/80" />
              <span>{{ mistake }}</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card class="border-white/[0.07] bg-card/40">
        <CardHeader class="pb-3">
          <CardTitle class="flex items-center gap-2 text-base text-foreground">
            <Lightbulb class="size-4" :style="{ color: guide.accent }" />
            Consejos de duelista
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul class="space-y-3">
            <li
              v-for="tip in guide.tips"
              :key="tip"
              class="flex gap-3 text-sm leading-relaxed text-muted-foreground"
            >
              <Check class="mt-0.5 size-4 shrink-0" :style="{ color: guide.accent }" />
              <span>{{ tip }}</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </section>

    <nav
      class="mt-16 flex flex-col gap-3 border-t border-white/[0.06] pt-8 sm:flex-row sm:justify-between"
    >
      <Button v-if="guide.prev" as-child variant="outline" class="justify-start">
        <RouterLink :to="guide.prev.to">
          <ArrowLeft />
          <span class="flex flex-col items-start leading-tight">
            <span class="text-[0.6rem] uppercase tracking-wider text-muted-foreground"
              >Anterior</span
            >
            {{ guide.prev.label }}
          </span>
        </RouterLink>
      </Button>
      <div v-else />

      <Button v-if="guide.next" as-child variant="secondary" class="justify-between">
        <RouterLink :to="guide.next.to">
          <span class="flex flex-col items-start leading-tight">
            <span class="text-[0.6rem] uppercase tracking-wider text-muted-foreground"
              >Siguiente</span
            >
            {{ guide.next.label }}
          </span>
          <ChevronRight />
        </RouterLink>
      </Button>
    </nav>
  </div>
</template>
