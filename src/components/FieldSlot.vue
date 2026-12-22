<script setup lang="ts">
import { Sparkles } from 'lucide-vue-next'
import type { FieldCard } from '@/lib/types'

const props = withDefaults(
  defineProps<{
    card: FieldCard | null
    placeholder?: string
    tone?: 'normal' | 'extra' | 'field'
  }>(),
  {
    tone: 'normal',
  },
)

const toneClass = {
  normal: '',
  extra: 'zone-extra',
  field: 'zone-field',
}
</script>

<template>
  <div
    class="field-zone group"
    :class="[toneClass[props.tone], card ? `has-card kind-${card.kind}` : '']"
    :title="card?.name"
  >
    <template v-if="card">
      <img
        v-if="!card.faceDown && card.img"
        :src="card.img"
        :alt="card.name"
        class="field-card"
        :class="{ 'is-defense': card.defense }"
        draggable="false"
      />
      <div v-else class="field-card card-back" :class="{ 'is-defense': card.defense }">
        <span class="card-back-ring">
          <Sparkles class="size-[45%]" />
        </span>
      </div>

      <span v-if="card.defense" class="zone-flag">
        {{ card.faceDown ? 'SET' : 'DEF' }}
      </span>
      <span class="zone-name">{{ card.name }}</span>
    </template>

    <template v-else>
      <span v-if="placeholder" class="zone-placeholder zone-placeholder-text">
        {{ placeholder }}
      </span>
      <span v-else class="zone-placeholder" aria-hidden="true">
        <span class="zone-placeholder-glyph" />
      </span>
    </template>
  </div>
</template>

<style scoped>
.field-zone {
  position: relative;
  align-self: center;
  aspect-ratio: 1 / 1.04;
  width: 100%;
  min-width: 0;
  border-radius: clamp(0.28rem, 0.7vw, 0.55rem);
  border: 1px solid rgba(190, 170, 255, 0.12);
  background:
    linear-gradient(160deg, rgba(255, 255, 255, 0.045), transparent 55%), rgba(10, 7, 22, 0.55);
  box-shadow: inset 0 0 18px rgba(0, 0, 0, 0.35);
  transition:
    border-color 0.3s ease,
    background-color 0.3s ease;
}

.field-zone:hover,
.field-zone:focus-within {
  z-index: 20;
}

.field-zone.zone-extra {
  border-color: rgba(217, 182, 95, 0.28);
  background:
    linear-gradient(160deg, rgba(217, 182, 95, 0.1), transparent 60%), rgba(12, 8, 24, 0.6);
}

.field-zone.zone-field {
  border-color: rgba(217, 182, 95, 0.34);
  background:
    radial-gradient(circle at 50% 50%, rgba(217, 182, 95, 0.14), transparent 70%),
    rgba(12, 8, 24, 0.6);
}

.field-zone.has-card {
  border-color: rgba(217, 182, 95, 0.34);
}

.field-zone.kind-fusion {
  border-color: rgba(192, 132, 252, 0.45);
  box-shadow:
    inset 0 0 22px rgba(192, 132, 252, 0.14),
    0 0 22px -12px rgba(192, 132, 252, 0.85);
}

.field-zone.kind-monster {
  border-color: rgba(217, 182, 95, 0.36);
}

.field-zone.kind-spell {
  border-color: rgba(74, 222, 128, 0.32);
}

.field-zone.kind-trap {
  border-color: rgba(244, 114, 182, 0.32);
}

.field-zone.kind-field {
  border-color: rgba(217, 182, 95, 0.42);
  box-shadow:
    inset 0 0 22px rgba(217, 182, 95, 0.16),
    0 0 24px -12px rgba(217, 182, 95, 0.9);
}

.field-zone:not(.has-card)::after {
  content: '';
  position: absolute;
  inset: 11%;
  border: 1px dashed rgba(190, 170, 255, 0.08);
  border-radius: 0.3rem;
  pointer-events: none;
}

.field-zone.zone-extra:not(.has-card)::after {
  border-color: rgba(217, 182, 95, 0.16);
}

.zone-placeholder {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: rgba(168, 154, 192, 0.2);
  font-size: clamp(0.5rem, 1.2vw, 1rem);
  line-height: 1;
  user-select: none;
}

.zone-placeholder-glyph {
  width: clamp(4px, 0.55vw, 8px);
  aspect-ratio: 1;
  transform: rotate(45deg);
  border: 1px solid rgba(217, 182, 95, 0.22);
  background: rgba(217, 182, 95, 0.08);
}

.zone-placeholder-text {
  font-size: clamp(0.34rem, 0.6vw, 0.52rem);
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(217, 182, 95, 0.5);
  padding: 0 0.2rem;
  text-align: center;
}

.field-card {
  position: absolute;
  left: 50%;
  top: 50%;
  height: 126%;
  width: auto;
  max-width: none;
  transform: translate(-50%, -50%) scale(0.95);
  transform-origin: center;
  border-radius: clamp(0.14rem, 0.3vw, 0.28rem);
  box-shadow:
    0 12px 22px -8px rgba(0, 0, 0, 0.9),
    0 0 0 1px rgba(255, 255, 255, 0.12);
  transition:
    transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
    filter 0.35s ease;
  z-index: 2;
  pointer-events: auto;
}

.field-zone:hover .field-card {
  z-index: 8;
  transform: translate(-50%, -50%) translateY(-4px) scale(1.06);
}

.field-zone:hover .field-card.is-defense {
  transform: translate(-50%, -50%) rotate(90deg) scale(0.85);
}

.field-card.is-defense {
  transform: translate(-50%, -50%) rotate(90deg) scale(0.85);
}

.card-back {
  display: grid;
  place-items: center;
  aspect-ratio: 813 / 1185;
  height: 126%;
  width: auto;
  border: 1px solid rgba(217, 182, 95, 0.45);
  background:
    repeating-linear-gradient(
      45deg,
      rgba(217, 182, 95, 0.06) 0,
      rgba(217, 182, 95, 0.06) 1px,
      transparent 1px,
      transparent 7px
    ),
    radial-gradient(circle at 50% 42%, rgba(139, 92, 246, 0.35), transparent 60%),
    linear-gradient(160deg, #1b1233, #0a0714 70%);
}

.card-back-ring {
  display: grid;
  place-items: center;
  width: 58%;
  aspect-ratio: 1;
  border-radius: 999px;
  border: 1px solid rgba(217, 182, 95, 0.45);
  color: #d9b65f;
  background: rgba(10, 7, 20, 0.55);
  box-shadow: inset 0 0 0 2px rgba(217, 182, 95, 0.08);
}

.zone-name {
  position: absolute;
  left: 50%;
  bottom: 4px;
  z-index: 9;
  max-width: 94%;
  transform: translate(-50%, 4px);
  border-radius: 999px;
  border: 1px solid rgba(217, 182, 95, 0.3);
  background: rgba(8, 5, 16, 0.92);
  padding: 0.15rem 0.45rem;
  font-size: clamp(0.4rem, 0.62vw, 0.5rem);
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #f3e9ff;
  opacity: 0;
  pointer-events: none;
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.field-zone:hover .zone-name {
  opacity: 1;
  transform: translate(-50%, 0);
}

.zone-flag {
  position: absolute;
  left: 4px;
  top: 4px;
  z-index: 7;
  border-radius: 0.2rem;
  background: rgba(8, 5, 16, 0.86);
  border: 1px solid rgba(255, 255, 255, 0.16);
  padding: 0.05rem 0.22rem;
  font-size: 0.42rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #fbbf24;
}

@media (max-width: 640px) {
  .zone-flag,
  .zone-name {
    display: none;
  }
}
</style>
