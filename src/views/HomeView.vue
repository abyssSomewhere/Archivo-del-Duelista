<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Flame,
  GitMerge,
  Hand,
  Hexagon,
  Layers,
  Link2,
  Orbit,
  Repeat2,
  Shield,
  Sparkles,
  Swords,
  Target,
  Trophy,
} from 'lucide-vue-next'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import SectionHeading from '@/components/SectionHeading.vue'

const stats = [
  { value: '8000', label: 'Life Points iniciales' },
  { value: '40–60', label: 'Cartas en el Deck' },
  { value: '5', label: 'Zonas de monstruos' },
  { value: '6', label: 'Fases por turno' },
]

const fundamentals = [
  {
    icon: Target,
    title: 'El objetivo',
    text: 'Gana reduciendo a 0 los Life Points del rival, haciendo que no pueda robar carta o mediante un efecto que declare la victoria. En torneos, un duelo se juega al mejor de tres.',
  },
  {
    icon: Layers,
    title: 'Tu mazo',
    text: 'El Deck principal lleva entre 40 y 60 cartas. El Extra Deck, hasta 15. Puedes incluir un máximo de 3 copias de cada carta con el mismo nombre.',
  },
  {
    icon: Hand,
    title: 'La mano',
    text: 'Empiezas con 5 cartas y robas 1 al inicio de cada uno de tus turnos. No hay límite de cartas en la mano al finalizar el turno.',
  },
  {
    icon: Swords,
    title: 'La Invocación Normal',
    text: 'Solo una por turno. Los monstruos de Nivel 5 y 6 piden 1 tributo; los de Nivel 7 o más, 2. Las Invocaciones Especiales no consumen este límite.',
  },
]

const fieldZones = [
  {
    name: 'Zonas de Monstruos',
    text: 'Cinco espacios donde colocas tus monstruos. Pueden estar en Ataque o Defensa, boca arriba o boca abajo.',
  },
  {
    name: 'Zonas de Mágicas y Trampas',
    text: 'Cinco espacios para Hechizos y Trampas. Las Zonas de Péndulo ocupan los extremos cuando se usan.',
  },
  {
    name: 'Zonas de Monstruos Extra',
    text: 'Dos zonas compartidas en el centro del campo. Cada jugador puede usar una para sus Invocaciones Especiales del Extra Deck.',
  },
  {
    name: 'Zona de Campo',
    text: 'Un espacio central para una única Carta Mágica de Campo activa.',
  },
  {
    name: 'Cementerio y Destierro',
    text: 'El Cementerio es la pila de cartas usadas o destruidas. El Destierro guarda cartas que quedan fuera del juego hasta que un efecto las devuelva.',
  },
  {
    name: 'Deck y Extra Deck',
    text: 'El Deck es tu pila de robo. El Extra Deck guarda Fusiones, Sincronías, Xyz, Péndulos y Links listos para invocar.',
  },
]

const phases = [
  {
    name: 'Draw Phase',
    text: 'Robas 1 carta. El jugador que empieza el duelo no roba en su primer turno.',
  },
  {
    name: 'Standby Phase',
    text: 'Se resuelven los efectos que se activan en la Standby Phase. Si no hay ninguno, avanzas.',
  },
  {
    name: 'Main Phase 1',
    text: 'Invocas monstruos, activas Mágicas y Trampas, colocas cartas boca abajo y preparas tu jugada.',
  },
  {
    name: 'Battle Phase',
    text: 'Declaras ataques con tus monstruos en posición de Ataque. Puedes atacar a monstruos o directamente si el rival no tiene ninguno.',
  },
  {
    name: 'Main Phase 2',
    text: 'Vuelves a jugar cartas después de atacar: invocas, colocas Trampas o preparas la defensa.',
  },
  {
    name: 'End Phase',
    text: 'El turno termina. Se resuelven los efectos de End Phase y el turno pasa al oponente.',
  },
]

const combat = [
  {
    icon: Shield,
    title: 'Posiciones de batalla',
    text: 'En Ataque, el monstruo usa su ATK y puede atacar. En Defensa, usa su DEF y protege tus Life Points. Al invocar, puedes colocarlo boca abajo en Defensa.',
  },
  {
    icon: Flame,
    title: 'Cálculo del daño',
    text: 'Ataque contra Ataque: el monstruo con menos ATK es destruido y su controlador recibe la diferencia. Ataque contra Defensa: si el ATK supera la DEF, el monstruo es destruido sin daño de batalla.',
  },
  {
    icon: Trophy,
    title: 'Ataque directo',
    text: 'Si el rival no controla monstruos, puedes atacar directamente y restar el ATK completo de tus monstruos a sus Life Points.',
  },
]

const summons = [
  {
    name: 'Fusión',
    to: '/fusion',
    icon: GitMerge,
    accent: '#c084fc',
    method: 'Método 01',
    text: 'Combina materiales concretos con una carta de Fusión para invocar un monstruo del Extra Deck.',
    badge: 'Carta de Fusión',
  },
  {
    name: 'Sincronía',
    to: '/sincronia',
    icon: Repeat2,
    accent: '#5eead4',
    method: 'Método 02',
    text: 'Suma los Niveles de un Cantante y sus compañeros hasta igualar el Nivel exacto del monstruo.',
    badge: 'Cantante + Niveles',
  },
  {
    name: 'Xyz',
    to: '/xyz',
    icon: Hexagon,
    accent: '#fbbf24',
    method: 'Método 03',
    text: 'Apila monstruos del mismo Nivel y desprende materiales para activar efectos devastadores.',
    badge: 'Rango y materiales',
  },
  {
    name: 'Péndulo',
    to: '/pendulo',
    icon: Orbit,
    accent: '#fb923c',
    method: 'Método 04',
    text: 'Coloca dos Escalas y abre una ventana para invocar varios monstruos en una sola jugada.',
    badge: 'Invocación múltiple',
  },
  {
    name: 'Link',
    to: '/link',
    icon: Link2,
    accent: '#38bdf8',
    method: 'Método 05',
    text: 'Usa flechas y zonas para conectar monstruos, abrir el campo y encadenar combos.',
    badge: 'Flechas y co-enlace',
  },
]

const habits = [
  'Lee la carta completa antes de activarla. En Yu-Gi-Oh! las cartas hacen exactamente lo que dicen.',
  'Los costes se pagan al activar; los efectos se resuelven después. No puedes cancelar una activación a mitad de camino.',
  'Una carta que dice “no puedes” normalmente gana a una que dice “puedes”. Aprende a leer las restricciones.',
  'Revisa cuántas Invocaciones Normales has usado: solo tienes una por turno, salvo que una carta diga lo contrario.',
  'Si una interacción no está clara, llama al juez. El reglamento oficial y las cartas siempre tienen la última palabra.',
]
</script>

<template>
  <div>
    <section class="relative overflow-hidden">
      <div
        class="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        aria-hidden="true"
      />
      <div
        class="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pb-24 lg:pt-20"
      >
        <div class="relative">
          <Badge variant="secondary" class="border-primary/20 bg-primary/[0.06] text-primary">
            <Sparkles class="size-3" />
            Guía para principiantes · Reglas actuales
          </Badge>

          <h1
            class="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Tu primer duelo
            <span class="text-gold-gradient block">empieza aquí.</span>
          </h1>

          <p class="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Aprende las reglas básicas de Yu-Gi-Oh! sin rodeos: el campo, las fases del turno, el
            combate y los cinco métodos de invocación que transforman un duelo en una estrategia.
          </p>

          <div class="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button as-child size="lg">
              <a href="#fundamentos">
                Empezar por lo básico
                <ArrowRight />
              </a>
            </Button>
            <Button as-child variant="outline" size="lg">
              <a href="#invocaciones">
                <BookOpen />
                Ver las invocaciones
              </a>
            </Button>
          </div>

          <div class="mt-8 flex items-center gap-3 text-xs text-muted-foreground">
            <span class="flex -space-x-2">
              <span
                class="grid size-7 place-items-center rounded-full border border-border bg-card text-primary"
              >
                <Swords class="size-3.5" />
              </span>
              <span
                class="grid size-7 place-items-center rounded-full border border-border bg-card text-accent"
              >
                <Sparkles class="size-3.5" />
              </span>
              <span
                class="grid size-7 place-items-center rounded-full border border-border bg-card text-emerald-400"
              >
                <Shield class="size-3.5" />
              </span>
            </span>
            Sin registro. Sin experiencia previa. Solo tú, tu mazo y las reglas.
          </div>
        </div>

        <div
          class="relative mx-auto flex h-[26rem] w-full max-w-md items-center justify-center sm:h-[30rem]"
        >
          <div class="absolute inset-8 rounded-full bg-accent/20 blur-[90px]" aria-hidden="true" />
          <div
            class="absolute left-1/2 top-1/2 h-80 w-56 -translate-x-1/2 -translate-y-1/2 rotate-[-12deg] rounded-2xl border border-primary/20 bg-gradient-to-br from-[#1c1233] to-[#0b0714] shadow-2xl"
            aria-hidden="true"
          />
          <div
            class="animate-float relative w-60 overflow-hidden rounded-2xl border-2 border-primary/50 bg-gradient-to-b from-[#1a112d] via-[#100a1d] to-[#0a0612] p-4 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95)] sm:w-64"
          >
            <div
              class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(217,182,95,0.16),transparent_60%)]"
            />
            <div class="relative">
              <div class="flex items-center justify-between">
                <span class="text-[0.55rem] font-bold uppercase tracking-[0.18em] text-primary/80">
                  Primer duelo
                </span>
                <span
                  class="rounded border border-primary/30 px-1 py-0.5 text-[0.5rem] font-bold uppercase tracking-wider text-primary/70"
                >
                  DARK
                </span>
              </div>
              <div class="mt-2 flex gap-0.5 text-primary">
                <Sparkles v-for="star in 4" :key="star" class="size-3" />
              </div>
              <div
                class="my-3 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
              />
              <div class="grid h-32 place-items-center">
                <div class="relative">
                  <div class="absolute inset-0 rounded-full bg-primary/20 blur-2xl" />
                  <div
                    class="relative grid size-24 place-items-center rounded-full border border-primary/30 bg-primary/[0.06]"
                  >
                    <Sparkles class="size-10 text-primary" />
                    <span
                      class="absolute inset-2 rounded-full border border-dashed border-primary/20"
                    />
                  </div>
                </div>
              </div>
              <p
                class="text-center font-display text-lg font-bold tracking-[0.1em] text-foreground"
              >
                DUELISTA
              </p>
              <p
                class="mt-1 text-center text-[0.6rem] uppercase tracking-[0.22em] text-muted-foreground"
              >
                Aprendiz · Nivel 1
              </p>
              <div class="mt-3 rounded-md border border-white/[0.07] bg-white/[0.02] p-2.5">
                <p class="text-[0.6rem] leading-relaxed text-muted-foreground">
                  Cuando esta carta es invocada: aprende las reglas, domina las fases y construye tu
                  primer mazo.
                </p>
              </div>
              <div
                class="mt-3 flex items-center justify-between border-t border-white/10 pt-2 text-[0.6rem] font-bold text-muted-foreground"
              >
                <span>ATK / 8000</span>
                <span>DEF / 8000</span>
              </div>
            </div>
          </div>

          <div
            class="absolute right-0 top-0 hidden rounded-xl border border-primary/25 bg-card/90 px-3 py-2 shadow-xl backdrop-blur sm:block"
          >
            <p class="text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">
              Life Points
            </p>
            <p class="font-display text-lg font-bold text-primary">8000</p>
          </div>
          <div
            class="absolute bottom-0 left-0 hidden rounded-xl border border-accent/25 bg-card/90 px-3 py-2 shadow-xl backdrop-blur sm:block"
          >
            <p class="text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">
              Fase actual
            </p>
            <p class="flex items-center gap-1.5 text-sm font-semibold text-foreground">
              <Clock class="size-3.5 text-accent" />
              Main Phase 1
            </p>
          </div>
        </div>
      </div>

      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          class="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.05] md:grid-cols-4"
        >
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="bg-[#0d0918]/90 px-5 py-6 text-center"
          >
            <p class="font-display text-2xl font-bold text-gold-gradient sm:text-3xl">
              {{ stat.value }}
            </p>
            <p class="mt-1 text-xs text-muted-foreground">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <section
      id="fundamentos"
      class="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <SectionHeading
        eyebrow="Fundamentos"
        title="Las reglas que sostienen el duelo"
        description="Antes de memorizar combos, entiende qué estás intentando conseguir y con qué recursos cuentas. Estas cuatro ideas aparecen en cada partida."
      />

      <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card
          v-for="fundamental in fundamentals"
          :key="fundamental.title"
          class="ornate-card group border-white/[0.07] transition-transform duration-300 hover:-translate-y-1"
        >
          <CardHeader>
            <span
              class="mb-2 grid size-10 place-items-center rounded-lg border border-primary/25 bg-primary/[0.07] text-primary transition-colors group-hover:border-primary/45"
            >
              <component :is="fundamental.icon" class="size-5" />
            </span>
            <CardTitle class="font-display">{{ fundamental.title }}</CardTitle>
          </CardHeader>
          <CardContent>
            <p class="text-sm leading-relaxed text-muted-foreground">{{ fundamental.text }}</p>
          </CardContent>
        </Card>
      </div>
    </section>

    <section
      id="campo"
      class="relative scroll-mt-24 border-y border-white/[0.06] bg-white/[0.015] py-20 lg:py-24"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Anatomía del duelo"
              title="Aprende a leer el campo"
              description="Cada zona tiene una función. Saber dónde va cada carta evita la mayoría de los errores de principiante."
            />

            <div class="mt-8 space-y-4">
              <div v-for="zone in fieldZones" :key="zone.name" class="flex gap-3">
                <span class="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                <div>
                  <p class="text-sm font-semibold text-foreground">{{ zone.name }}</p>
                  <p class="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                    {{ zone.text }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div class="relative">
            <div
              class="pointer-events-none absolute -inset-6 rounded-[2rem] bg-accent/10 blur-3xl"
              aria-hidden="true"
            />
            <div
              class="relative rounded-2xl border border-primary/20 bg-[#0c0817]/90 p-4 shadow-2xl sm:p-6"
            >
              <div class="flex items-center justify-between pb-3">
                <p
                  class="text-[0.6rem] font-bold uppercase tracking-[0.24em] text-muted-foreground"
                >
                  Lado del oponente
                </p>
                <span
                  class="rounded border border-white/10 px-1.5 py-0.5 text-[0.5rem] uppercase tracking-wider text-muted-foreground"
                >
                  5 zonas
                </span>
              </div>

              <div class="grid grid-cols-5 gap-1.5">
                <div
                  v-for="n in 5"
                  :key="`om-${n}`"
                  class="aspect-[3/4] rounded-md border border-white/[0.06] bg-white/[0.02]"
                />
              </div>
              <div class="mt-1.5 grid grid-cols-5 gap-1.5">
                <div
                  v-for="n in 5"
                  :key="`os-${n}`"
                  class="aspect-[4/3] rounded-md border border-white/[0.06] bg-white/[0.015]"
                />
              </div>

              <div class="my-3 flex items-center gap-2">
                <div
                  class="flex h-14 flex-1 flex-col items-center justify-center rounded-md border border-dashed border-primary/35 bg-primary/[0.05] text-center"
                >
                  <span class="text-[0.5rem] font-bold uppercase tracking-wider text-primary"
                    >Extra</span
                  >
                  <span class="text-[0.5rem] uppercase tracking-wider text-primary/70"
                    >Monster Zone</span
                  >
                </div>
                <div
                  class="grid h-14 flex-1 place-items-center rounded-md border border-white/[0.07] bg-white/[0.02] text-center"
                >
                  <div>
                    <span
                      class="block text-[0.5rem] font-semibold uppercase tracking-wider text-muted-foreground"
                      >Field</span
                    >
                    <span
                      class="block text-[0.5rem] uppercase tracking-wider text-muted-foreground/60"
                      >Spell</span
                    >
                  </div>
                </div>
                <div
                  class="flex h-14 flex-1 flex-col items-center justify-center rounded-md border border-dashed border-primary/35 bg-primary/[0.05] text-center"
                >
                  <span class="text-[0.5rem] font-bold uppercase tracking-wider text-primary"
                    >Extra</span
                  >
                  <span class="text-[0.5rem] uppercase tracking-wider text-primary/70"
                    >Monster Zone</span
                  >
                </div>
              </div>

              <div class="grid grid-cols-5 gap-1.5">
                <div
                  v-for="n in 5"
                  :key="`ps-${n}`"
                  class="aspect-[4/3] rounded-md border border-white/[0.06] bg-white/[0.015]"
                />
              </div>
              <div class="mt-1.5 grid grid-cols-5 gap-1.5">
                <div
                  v-for="n in 5"
                  :key="`pm-${n}`"
                  class="aspect-[3/4] rounded-md border border-white/[0.08] bg-white/[0.025]"
                />
              </div>

              <div class="flex items-center justify-between pt-3">
                <p
                  class="text-[0.6rem] font-bold uppercase tracking-[0.24em] text-muted-foreground"
                >
                  Tu lado
                </p>
                <span
                  class="rounded border border-white/10 px-1.5 py-0.5 text-[0.5rem] uppercase tracking-wider text-muted-foreground"
                >
                  Main deck
                </span>
              </div>

              <div class="mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                <div
                  v-for="pile in ['Deck', 'Extra Deck', 'Cementerio', 'Destierro']"
                  :key="pile"
                  class="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-2 text-center text-[0.6rem] font-medium text-muted-foreground"
                >
                  {{ pile }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="turno" class="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading
        eyebrow="El turno"
        title="Seis fases, una secuencia"
        description="Los turnos siguen siempre el mismo orden. Aprenderlo te permite saber qué puedes hacer, cuándo y qué esperar del rival."
      />

      <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card
          v-for="(phase, index) in phases"
          :key="phase.name"
          class="ornate-card border-white/[0.07]"
        >
          <CardHeader class="pb-3">
            <div class="flex items-start justify-between">
              <div>
                <p class="text-[0.6rem] font-bold uppercase tracking-[0.24em] text-primary/70">
                  Fase {{ String(index + 1).padStart(2, '0') }}
                </p>
                <CardTitle class="mt-1.5 font-display text-lg">{{ phase.name }}</CardTitle>
              </div>
              <span
                class="grid size-8 place-items-center rounded-full border border-white/10 text-xs font-semibold text-muted-foreground"
              >
                {{ index + 1 }}
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <p class="text-sm leading-relaxed text-muted-foreground">{{ phase.text }}</p>
          </CardContent>
        </Card>
      </div>
    </section>

    <section
      id="combate"
      class="scroll-mt-24 border-y border-white/[0.06] bg-white/[0.015] py-20 lg:py-24"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Combate"
              title="Cómo se resuelve una batalla"
              description="Atacar no siempre significa destruir: la posición importa. Domina estas tres ideas y tus ataques serán mucho más eficientes."
            />

            <div class="mt-8 space-y-5">
              <div v-for="rule in combat" :key="rule.title" class="flex gap-4">
                <span
                  class="grid size-10 shrink-0 place-items-center rounded-lg border border-primary/20 bg-primary/[0.06] text-primary"
                >
                  <component :is="rule.icon" class="size-5" />
                </span>
                <div>
                  <p class="text-sm font-semibold text-foreground">{{ rule.title }}</p>
                  <p class="mt-1 text-sm leading-relaxed text-muted-foreground">{{ rule.text }}</p>
                </div>
              </div>
            </div>
          </div>

          <Card class="ornate-card border-white/10">
            <CardContent class="p-6 sm:p-8">
              <p class="text-[0.6rem] font-bold uppercase tracking-[0.24em] text-primary/70">
                Ejemplo de batalla
              </p>
              <div class="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                <div class="rounded-lg border border-primary/25 bg-primary/[0.06] p-4 text-center">
                  <p class="font-display text-2xl font-bold text-primary">2500</p>
                  <p class="mt-1 text-[0.6rem] uppercase tracking-wider text-muted-foreground">
                    ATK atacante
                  </p>
                </div>
                <Swords class="size-5 text-muted-foreground" />
                <div class="rounded-lg border border-white/10 bg-white/[0.03] p-4 text-center">
                  <p class="font-display text-2xl font-bold text-foreground">2000</p>
                  <p class="mt-1 text-[0.6rem] uppercase tracking-wider text-muted-foreground">
                    ATK defensor
                  </p>
                </div>
              </div>

              <div class="mt-5 rounded-lg border border-red-400/20 bg-red-500/[0.06] p-4">
                <p class="text-sm font-semibold text-red-300">Resultado</p>
                <p class="mt-1 text-sm leading-relaxed text-muted-foreground">
                  El defensor es destruido y su controlador recibe 500 puntos de daño de batalla
                  (2500 − 2000).
                </p>
              </div>

              <div class="mt-4 rounded-lg border border-emerald-400/20 bg-emerald-500/[0.05] p-4">
                <p class="text-sm font-semibold text-emerald-300">Recuerda</p>
                <p class="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Los monstruos pueden atacar el mismo turno en que son invocados, salvo que la
                  carta diga lo contrario. El jugador que empieza no puede atacar en su primer
                  turno.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <section
      id="invocaciones"
      class="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Extra Deck"
          title="Cinco formas de cambiar el duelo"
          description="La Invocación Normal es solo el principio. Estos métodos te permiten traer monstruos del Extra Deck y construir jugadas mucho más grandes."
        />
        <Badge variant="secondary" class="w-fit shrink-0 border-white/10">
          Elige una guía y empieza
        </Badge>
      </div>

      <div class="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card
          v-for="summon in summons"
          :key="summon.name"
          class="ornate-card group flex flex-col border-white/[0.07] transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
        >
          <CardContent class="flex flex-1 flex-col p-6">
            <div class="flex items-start justify-between">
              <span
                class="grid size-12 place-items-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
                :style="{
                  color: summon.accent,
                  borderColor: `${summon.accent}40`,
                  background: `${summon.accent}12`,
                  boxShadow: `0 0 30px -12px ${summon.accent}80`,
                }"
              >
                <component :is="summon.icon" class="size-6" />
              </span>
              <span
                class="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-muted-foreground"
              >
                {{ summon.method }}
              </span>
            </div>

            <h3 class="mt-5 font-display text-2xl font-bold tracking-tight">{{ summon.name }}</h3>
            <p class="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
              {{ summon.text }}
            </p>

            <div
              class="mt-4 flex items-center gap-2 text-[0.65rem] uppercase tracking-wider"
              :style="{ color: summon.accent }"
            >
              <span class="size-1 rounded-full" :style="{ background: summon.accent }" />
              {{ summon.badge }}
            </div>

            <Button as-child variant="outline" class="mt-5 w-full justify-between">
              <RouterLink :to="summon.to">
                Ver guía de {{ summon.name }}
                <ArrowRight class="transition-transform duration-300 group-hover:translate-x-1" />
              </RouterLink>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
      <div
        class="ornate-card relative overflow-hidden rounded-3xl border border-primary/20 p-6 sm:p-10 lg:p-12"
      >
        <div
          class="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-primary/10 blur-[90px]"
          aria-hidden="true"
        />
        <div class="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p class="eyebrow">Antes de tu primer duelo</p>
            <h2 class="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Cinco hábitos de un buen duelista
            </h2>
            <ul class="mt-6 space-y-4">
              <li
                v-for="habit in habits"
                :key="habit"
                class="flex gap-3 text-sm leading-relaxed text-muted-foreground"
              >
                <span
                  class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-primary/30 bg-primary/10 text-primary"
                >
                  <Check class="size-3" />
                </span>
                {{ habit }}
              </li>
            </ul>
          </div>

          <Card class="border-white/10 bg-black/20">
            <CardContent class="p-6 text-center">
              <div
                class="mx-auto grid size-14 place-items-center rounded-full border border-primary/30 bg-primary/10 text-primary"
              >
                <Sparkles class="size-6" />
              </div>
              <p class="mt-4 font-display text-xl font-semibold">¿Listo para invocar?</p>
              <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
                Elige tu primer método y aprende paso a paso con ejemplos claros.
              </p>
              <div class="mt-5 grid gap-2">
                <Button as-child>
                  <RouterLink to="/fusion">
                    Empezar por Fusión
                    <ArrowRight />
                  </RouterLink>
                </Button>
                <Button as-child variant="ghost">
                  <RouterLink to="/link">O saltar a Link</RouterLink>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  </div>
</template>
