<script setup lang="ts">
import { Sparkles } from 'lucide-vue-next'
import FieldPile from '@/components/FieldPile.vue'
import FieldSlot from '@/components/FieldSlot.vue'
import type { FieldBoard, FieldCard } from '@/lib/types'

const props = defineProps<{
  opponent: FieldBoard
  player: FieldBoard
  extraMonsters: [FieldCard | null, FieldCard | null]
}>()

const zoneColumn = (index: number) => index + 2
</script>

<template>
  <div class="relative">
    <div
      class="pointer-events-none absolute -inset-4 rounded-[2rem] bg-accent/10 blur-3xl sm:-inset-6"
      aria-hidden="true"
    />

    <div
      class="duel-arena relative rounded-2xl border border-primary/20 bg-[#0c0817]/92 p-2.5 shadow-2xl sm:p-5"
    >
      <div
        class="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
        aria-hidden="true"
      />

      <div class="relative flex items-center justify-between gap-2 pb-2 sm:pb-3">
        <div class="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <span
            class="size-1.5 shrink-0 rounded-full bg-fuchsia-400 shadow-[0_0_10px_rgba(232,121,249,0.9)]"
          />
          <span
            class="text-[0.55rem] font-bold uppercase tracking-[0.18em] text-fuchsia-200/85 sm:text-[0.62rem] sm:tracking-[0.22em]"
          >
            Oponente
          </span>
          <span
            class="rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 text-[0.46rem] font-semibold tracking-wider text-muted-foreground sm:text-[0.52rem]"
          >
            8000 LP
          </span>
        </div>
        <span
          class="hidden shrink-0 items-center gap-1.5 rounded-full border border-primary/25 bg-primary/[0.07] px-2.5 py-0.5 text-[0.5rem] font-bold uppercase tracking-[0.18em] text-primary sm:inline-flex"
        >
          <Sparkles class="size-2.5" />
          Espejo Branded
        </span>
      </div>

      <div class="duel-grid relative">
        <!-- Fila 1 · Magias y Trampas del oponente -->
        <FieldSlot
          v-for="(card, index) in props.opponent.spells"
          :key="`os-${index}`"
          :card="card"
          :style="{ gridColumn: zoneColumn(index), gridRow: 1 }"
        />
        <FieldPile
          :style="{ gridColumn: 1, gridRow: 1 }"
          label="Extra"
          kind="extra"
          owner="opponent"
          :count="props.opponent.extraDeck"
        />
        <FieldPile
          :style="{ gridColumn: 7, gridRow: 1 }"
          label="Deck"
          kind="deck"
          owner="opponent"
          :count="props.opponent.deck"
        />

        <!-- Fila 2 · Monstruos del oponente -->
        <FieldPile
          :style="{ gridColumn: 1, gridRow: 2 }"
          label="Cementerio"
          kind="gy"
          owner="opponent"
          :count="props.opponent.gy.count"
          :top="props.opponent.gy.top?.img"
        />
        <FieldSlot
          v-for="(card, index) in props.opponent.monsters"
          :key="`om-${index}`"
          :card="card"
          :style="{ gridColumn: zoneColumn(index), gridRow: 2 }"
        />
        <FieldSlot
          :card="props.opponent.field ?? null"
          tone="field"
          placeholder="Campo"
          :style="{ gridColumn: 7, gridRow: 2 }"
        />

        <!-- Fila 3 · Zonas de Monstruos Extra -->
        <FieldPile
          :style="{ gridColumn: 1, gridRow: 3 }"
          label="Destierro"
          kind="banish"
          owner="opponent"
          :count="props.opponent.banished.count"
          :top="props.opponent.banished.top?.img"
        />
        <FieldSlot
          :card="props.extraMonsters[0]"
          tone="extra"
          :style="{ gridColumn: 3, gridRow: 3 }"
        />
        <div class="duel-core" :style="{ gridColumn: 4, gridRow: 3 }" aria-hidden="true">
          <span class="duel-core-ring">
            <Sparkles class="size-3 sm:size-3.5" />
          </span>
          <span class="duel-core-label">Extra</span>
        </div>
        <FieldSlot
          :card="props.extraMonsters[1]"
          tone="extra"
          :style="{ gridColumn: 5, gridRow: 3 }"
        />
        <FieldPile
          :style="{ gridColumn: 7, gridRow: 3 }"
          label="Destierro"
          kind="banish"
          :count="props.player.banished.count"
          :top="props.player.banished.top?.img"
        />

        <!-- Fila 4 · Tus monstruos -->
        <FieldPile
          :style="{ gridColumn: 1, gridRow: 4 }"
          label="Cementerio"
          kind="gy"
          :count="props.player.gy.count"
          :top="props.player.gy.top?.img"
        />
        <FieldSlot
          v-for="(card, index) in props.player.monsters"
          :key="`pm-${index}`"
          :card="card"
          :style="{ gridColumn: zoneColumn(index), gridRow: 4 }"
        />
        <FieldSlot
          :card="props.player.field ?? null"
          tone="field"
          placeholder="Campo"
          :style="{ gridColumn: 7, gridRow: 4 }"
        />

        <!-- Fila 5 · Tus Magias y Trampas -->
        <FieldPile
          :style="{ gridColumn: 1, gridRow: 5 }"
          label="Extra"
          kind="extra"
          :count="props.player.extraDeck"
        />
        <FieldSlot
          v-for="(card, index) in props.player.spells"
          :key="`ps-${index}`"
          :card="card"
          :style="{ gridColumn: zoneColumn(index), gridRow: 5 }"
        />
        <FieldPile
          :style="{ gridColumn: 7, gridRow: 5 }"
          label="Deck"
          kind="deck"
          :count="props.player.deck"
        />
      </div>

      <div class="relative flex items-center justify-between gap-2 pt-2 sm:pt-3">
        <div class="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <span
            class="size-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_10px_rgba(217,182,95,0.9)]"
          />
          <span
            class="text-[0.55rem] font-bold uppercase tracking-[0.18em] text-primary sm:text-[0.62rem] sm:tracking-[0.22em]"
          >
            Tú
          </span>
          <span
            class="rounded border border-primary/20 bg-primary/[0.06] px-1.5 py-0.5 text-[0.46rem] font-semibold tracking-wider text-primary/90 sm:text-[0.52rem]"
          >
            8000 LP
          </span>
        </div>
        <span
          class="truncate text-[0.46rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80 sm:text-[0.52rem] sm:tracking-[0.18em]"
        >
          Tu turno · Main Phase 1
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.duel-arena {
  background-image:
    linear-gradient(160deg, rgba(255, 255, 255, 0.035), transparent 45%),
    radial-gradient(ellipse 60% 45% at 50% 50%, rgba(139, 92, 246, 0.1), transparent 70%);
}

.duel-grid {
  display: grid;
  grid-template-columns: 0.86fr repeat(5, 1fr) 0.86fr;
  gap: clamp(3px, 0.5vw, 7px);
  align-items: stretch;
}

.duel-grid > * {
  min-width: 0;
}

.duel-core {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  pointer-events: none;
}

.duel-core::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  height: 1px;
  width: 140%;
  transform: translate(-50%, -50%);
  background: linear-gradient(
    90deg,
    transparent,
    rgba(217, 182, 95, 0.35) 20%,
    rgba(217, 182, 95, 0.35) 80%,
    transparent
  );
}

.duel-core-ring {
  position: relative;
  display: grid;
  width: clamp(1.6rem, 3vw, 2.3rem);
  aspect-ratio: 1;
  place-items: center;
  transform: rotate(45deg);
  border-radius: 0.45rem;
  border: 1px solid rgba(217, 182, 95, 0.5);
  background:
    radial-gradient(circle at 50% 50%, rgba(217, 182, 95, 0.28), transparent 70%),
    rgba(10, 7, 22, 0.9);
  color: #f5dfa0;
  box-shadow:
    0 0 22px -6px rgba(217, 182, 95, 0.7),
    inset 0 0 10px rgba(217, 182, 95, 0.16);
}

.duel-core-ring :deep(svg) {
  transform: rotate(-45deg);
}

.duel-core-label {
  position: relative;
  font-size: clamp(0.32rem, 0.55vw, 0.44rem);
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(217, 182, 95, 0.72);
}
</style>
