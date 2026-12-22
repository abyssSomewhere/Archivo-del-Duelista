<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight, ChevronDown, Link2, Sparkles } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import wallpaper from '@/assets/branded/door-wallpaper.webp'

const root = ref<HTMLElement | null>(null)
const raw = ref(0)
const reduced = ref(false)
let frame = 0
let media: MediaQueryList | null = null

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = clamp((value - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

const open = computed(() => easeInOutCubic(clamp((raw.value - 0.05) / 0.64)))
const reveal = computed(() => smoothstep(0.32, 0.76, raw.value))
const interactive = computed(() => reduced.value || raw.value > 0.72)

function update() {
  frame = 0
  const el = root.value
  if (!el || reduced.value) return
  const rect = el.getBoundingClientRect()
  const distance = rect.height - window.innerHeight
  raw.value = distance > 0 ? clamp(-rect.top / distance) : 1
}

function requestUpdate() {
  if (!frame) frame = requestAnimationFrame(update)
}

function handleMediaChange(event: MediaQueryListEvent) {
  reduced.value = event.matches
  raw.value = event.matches ? 1 : 0
  if (!event.matches) requestUpdate()
}

onMounted(() => {
  media = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduced.value = media.matches
  raw.value = media.matches ? 1 : 0
  media.addEventListener('change', handleMediaChange)
  update()
  window.addEventListener('scroll', requestUpdate, { passive: true })
  window.addEventListener('resize', requestUpdate)
})

onBeforeUnmount(() => {
  media?.removeEventListener('change', handleMediaChange)
  window.removeEventListener('scroll', requestUpdate)
  window.removeEventListener('resize', requestUpdate)
  if (frame) cancelAnimationFrame(frame)
})

const contentStyle = computed(() => ({
  opacity: reduced.value ? 1 : reveal.value,
  transform: `translate3d(0, ${(1 - reveal.value) * 36}px, 0) scale(${0.96 + reveal.value * 0.04})`,
}))

const leftStyle = computed(() => ({
  transform: `translate3d(${-open.value * 122}%, 0, 0) rotateY(${open.value * 24}deg)`,
}))
const rightStyle = computed(() => ({
  transform: `translate3d(${open.value * 122}%, 0, 0) rotateY(${-open.value * 24}deg)`,
}))
const shadeStyle = computed(() => ({ opacity: reduced.value ? 0 : open.value * 0.82 }))
const sealStyle = computed(() => ({
  opacity: reduced.value ? 0 : clamp(1 - open.value * 2.4),
  transform: `translate(-50%, -50%) scale(${1 + open.value * 0.6}) rotate(${open.value * 36}deg)`,
}))
const seamStyle = computed(() => ({ opacity: reduced.value ? 0 : clamp(1 - open.value * 3.2) }))
const hintStyle = computed(() => ({ opacity: reduced.value ? 0 : clamp(1 - raw.value * 7) }))
const lightsStyle = computed(() => ({ opacity: reduced.value ? 1 : 0.3 + open.value * 0.7 }))
const progressStyle = computed(() => ({
  width: `${Math.round(clamp(raw.value / 0.7) * 100)}%`,
}))
</script>

<template>
  <section
    ref="root"
    class="branded-gate relative h-[240svh] sm:h-[270svh] lg:h-[300svh]"
    :class="{ 'is-static': reduced }"
    aria-labelledby="gate-title"
  >
    <div class="gate-pin sticky top-0 h-svh overflow-hidden bg-[#07040e]">
      <!-- Fondo revelado tras abrir las puertas -->
      <div class="gate-bg absolute inset-0" aria-hidden="true">
        <img :src="wallpaper" alt="" class="size-full scale-[1.04] object-cover" />
        <div class="absolute inset-0 bg-[#07040e]/80" />
        <div class="gate-aurora absolute inset-0" :style="lightsStyle" />
        <div class="gate-vignette absolute inset-0" />
      </div>

      <!-- Contenido que aparece al cruzar la puerta -->
      <div
        class="gate-content absolute inset-0 z-10 flex items-center justify-center px-5 pb-10 pt-24 sm:px-8"
        :style="contentStyle"
        :inert="!interactive"
      >
        <div class="mx-auto max-w-3xl text-center">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/[0.08] px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.28em] text-primary backdrop-blur-sm"
          >
            <Sparkles class="size-3.5" />
            Tu turno
          </span>

          <h2
            id="gate-title"
            class="mt-6 text-balance font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl"
          >
            La puerta está abierta.
            <span class="text-gold-gradient mt-1 block">Tu primer duelo te espera.</span>
          </h2>

          <p
            class="mx-auto mt-5 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            Ya conoces el campo, las fases y las cinco formas de invocar. Solo falta elegir un
            método y practicarlo paso a paso con ejemplos claros.
          </p>

          <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button as-child size="lg" class="w-full sm:w-auto">
              <RouterLink to="/fusion">
                Empezar por Fusión
                <ArrowRight />
              </RouterLink>
            </Button>
            <Button
              as-child
              size="lg"
              variant="outline"
              class="w-full border-white/15 bg-black/30 backdrop-blur-sm sm:w-auto"
            >
              <RouterLink to="/link">
                <Link2 />
                Aprender Link
              </RouterLink>
            </Button>
          </div>

          <p
            class="mt-6 text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground/75 sm:text-[0.65rem]"
          >
            Cinco guías · Ejemplos paso a paso · Sin experiencia previa
          </p>
        </div>
      </div>

      <!-- Puertas -->
      <div v-if="!reduced" class="gate-panels absolute inset-0 z-20" aria-hidden="true">
        <div class="gate-panel gate-panel-left" :style="leftStyle">
          <img :src="wallpaper" alt="" class="gate-panel-art" draggable="false" />
          <div class="gate-panel-overlay gate-panel-overlay-left" />
          <div class="gate-panel-copy gate-panel-copy-left">
            <p class="gate-kicker">
              Archivo del Duelista<span class="hidden sm:inline"> · Vol. 01</span>
            </p>
            <p class="gate-title">El duelo</p>
            <p class="gate-sub">
              Dos dragones. Un campo de batalla. Una puerta a punto de abrirse.
            </p>
          </div>
          <div class="gate-panel-shade" :style="shadeStyle" />
        </div>

        <div class="gate-panel gate-panel-right" :style="rightStyle">
          <img
            :src="wallpaper"
            alt=""
            class="gate-panel-art gate-panel-art-right"
            draggable="false"
          />
          <div class="gate-panel-overlay gate-panel-overlay-right" />
          <div class="gate-panel-copy gate-panel-copy-right">
            <p class="gate-title gate-title-gold">Te espera</p>
            <div class="gate-hint" :style="hintStyle">
              <span class="gate-hint-label">Desliza para abrir</span>
              <span class="gate-mouse">
                <ChevronDown class="size-4 animate-bounce" />
              </span>
              <span class="gate-progress">
                <span class="gate-progress-fill" :style="progressStyle" />
              </span>
            </div>
          </div>
          <div class="gate-panel-shade" :style="shadeStyle" />
        </div>
      </div>

      <!-- Sello y línea de luz en la unión -->
      <template v-if="!reduced">
        <div
          class="gate-seam pointer-events-none absolute inset-y-0 left-1/2 z-30 w-px -translate-x-1/2"
          :style="seamStyle"
          aria-hidden="true"
        />
        <div
          class="gate-seal pointer-events-none absolute left-1/2 top-1/2 z-30"
          :style="sealStyle"
          aria-hidden="true"
        >
          <span class="gate-seal-ring">
            <Sparkles class="size-6" />
          </span>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
.gate-bg img {
  filter: blur(1.5px) brightness(0.6) saturate(1.1);
}

.gate-aurora {
  background:
    radial-gradient(ellipse 55% 50% at 50% 46%, rgba(217, 182, 95, 0.22), transparent 70%),
    radial-gradient(ellipse 42% 48% at 18% 82%, rgba(139, 92, 246, 0.24), transparent 70%),
    radial-gradient(ellipse 42% 48% at 84% 16%, rgba(232, 121, 249, 0.16), transparent 70%);
  transition: opacity 0.3s linear;
}

.gate-vignette {
  background: radial-gradient(
    ellipse 75% 70% at 50% 50%,
    transparent 40%,
    rgba(5, 3, 11, 0.85) 100%
  );
}

.gate-panels {
  perspective: 1700px;
  overflow: hidden;
}

.gate-panel {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 50%;
  overflow: hidden;
  backface-visibility: hidden;
  will-change: transform;
}

.gate-panel-left {
  left: 0;
  transform-origin: left center;
  border-right: 1px solid rgba(217, 182, 95, 0.55);
  box-shadow:
    24px 0 60px -24px rgba(0, 0, 0, 0.95),
    inset -22px 0 42px -26px rgba(217, 182, 95, 0.55);
}

.gate-panel-right {
  right: 0;
  transform-origin: right center;
  border-left: 1px solid rgba(217, 182, 95, 0.55);
  box-shadow:
    -24px 0 60px -24px rgba(0, 0, 0, 0.95),
    inset 22px 0 42px -26px rgba(217, 182, 95, 0.55);
}

.gate-panel-art {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 100vw;
  max-width: none;
  object-fit: cover;
  object-position: center;
  user-select: none;
  pointer-events: none;
}

.gate-panel-art-right {
  left: auto;
  right: 0;
}

.gate-panel-overlay {
  position: absolute;
  inset: 0;
}

.gate-panel-overlay-left {
  background:
    linear-gradient(to top, rgba(6, 3, 12, 0.95) 0%, rgba(6, 3, 12, 0.42) 34%, transparent 62%),
    linear-gradient(to right, rgba(6, 3, 12, 0.55) 0%, transparent 48%);
}

.gate-panel-overlay-right {
  background:
    linear-gradient(to top, rgba(6, 3, 12, 0.95) 0%, rgba(6, 3, 12, 0.42) 34%, transparent 62%),
    linear-gradient(to left, rgba(6, 3, 12, 0.55) 0%, transparent 48%);
}

.gate-panel-copy {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: 1.5rem 1.5rem 2.6rem;
}

.gate-panel-copy-left {
  align-items: flex-start;
}

.gate-panel-copy-right {
  align-items: flex-end;
  text-align: right;
}

.gate-kicker {
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: rgba(245, 223, 160, 0.9);
}

.gate-title {
  font-family: var(--font-display);
  font-size: clamp(1.45rem, 5.7vw, 5.4rem);
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  color: var(--foreground);
  text-shadow: 0 6px 30px rgba(0, 0, 0, 0.85);
}

.gate-title-gold {
  background: linear-gradient(120deg, #f7e8b5 0%, #d9b65f 40%, #b8892c 65%, #f5dfa0 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 6px 26px rgba(0, 0, 0, 0.85));
}

.gate-sub {
  max-width: 16rem;
  font-size: 0.72rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.68);
  text-wrap: pretty;
}

.gate-hint {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.55rem;
}

.gate-hint-label {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.82);
}

.gate-mouse {
  display: grid;
  width: 1.65rem;
  height: 2.4rem;
  place-items: center;
  border-radius: 999px;
  border: 1px solid rgba(217, 182, 95, 0.55);
  color: #f5dfa0;
  background: rgba(8, 5, 16, 0.45);
  box-shadow: 0 0 20px -6px rgba(217, 182, 95, 0.7);
}

.gate-progress {
  display: block;
  height: 1px;
  width: 4.2rem;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.16);
}

.gate-progress-fill {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, rgba(217, 182, 95, 0.5), #f5dfa0);
  transition: width 0.12s linear;
}

.gate-panel-shade {
  position: absolute;
  inset: 0;
  z-index: 3;
  background: #05030b;
  pointer-events: none;
}

.gate-seam {
  background: linear-gradient(
    to bottom,
    transparent 0%,
    rgba(217, 182, 95, 0.65) 18%,
    rgba(255, 240, 190, 0.95) 50%,
    rgba(217, 182, 95, 0.65) 82%,
    transparent 100%
  );
  box-shadow:
    0 0 22px 2px rgba(217, 182, 95, 0.5),
    0 0 80px 12px rgba(217, 182, 95, 0.22);
}

.gate-seal {
  display: grid;
  width: 5.6rem;
  height: 5.6rem;
  place-items: center;
  border-radius: 999px;
  border: 1px solid rgba(217, 182, 95, 0.65);
  background: radial-gradient(circle at 50% 50%, rgba(30, 20, 52, 0.92), rgba(7, 4, 14, 0.68));
  box-shadow:
    0 0 46px -8px rgba(217, 182, 95, 0.65),
    inset 0 0 0 6px rgba(7, 4, 14, 0.55),
    inset 0 0 0 7px rgba(217, 182, 95, 0.28);
  color: #f5dfa0;
  backdrop-filter: blur(4px);
}

.gate-seal::before {
  content: '';
  position: absolute;
  inset: -0.62rem;
  border-radius: 999px;
  border: 1px dashed rgba(217, 182, 95, 0.4);
  animation: seal-spin 28s linear infinite;
}

.gate-seal-ring {
  display: grid;
  width: 3.6rem;
  height: 3.6rem;
  place-items: center;
  border-radius: 0.9rem;
  transform: rotate(45deg);
  border: 1px solid rgba(217, 182, 95, 0.45);
  background: rgba(8, 5, 16, 0.55);
  box-shadow: inset 0 0 18px rgba(217, 182, 95, 0.2);
}

.gate-seal-ring :deep(svg) {
  transform: rotate(-45deg);
}

@keyframes seal-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (min-width: 640px) {
  .gate-panel-copy {
    padding: 2.5rem 2.5rem 3.2rem;
  }

  .gate-kicker {
    font-size: 0.66rem;
  }

  .gate-sub {
    font-size: 0.82rem;
  }

  .gate-hint-label {
    font-size: 0.66rem;
  }
}

@media (min-width: 1024px) {
  .gate-panel-copy {
    padding: 3.5rem 3.5rem 4.2rem;
  }

  .gate-sub {
    font-size: 0.9rem;
  }
}

@media (max-width: 400px) {
  .gate-seal {
    width: 4.6rem;
    height: 4.6rem;
  }

  .gate-seal-ring {
    width: 2.9rem;
    height: 2.9rem;
  }

  .gate-panel-copy {
    gap: 0.65rem;
    padding: 1.25rem 1.1rem 2.2rem;
  }

  .gate-kicker {
    font-size: 0.46rem;
    letter-spacing: 0.2em;
  }

  .gate-sub {
    font-size: 0.62rem;
    max-width: 12rem;
  }

  .gate-hint-label {
    font-size: 0.48rem;
    letter-spacing: 0.2em;
  }

  .gate-hint {
    gap: 0.4rem;
  }

  .gate-mouse {
    width: 1.4rem;
    height: 2rem;
  }
}

/* Movimiento reducido: sin puertas animadas, contenido visible y estático */
.branded-gate.is-static {
  height: auto;
}

.branded-gate.is-static .gate-pin {
  position: relative;
  height: auto;
  min-height: min(88svh, 46rem);
}

.branded-gate.is-static .gate-content {
  position: relative;
  inset: auto;
  padding-top: 5.5rem;
  padding-bottom: 4.5rem;
  opacity: 1 !important;
  transform: none !important;
}

.branded-gate.is-static .gate-vignette {
  background: radial-gradient(
    ellipse 80% 75% at 50% 50%,
    transparent 30%,
    rgba(5, 3, 11, 0.85) 100%
  );
}
</style>
