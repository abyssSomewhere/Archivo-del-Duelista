<script setup lang="ts">
import { Sparkles } from 'lucide-vue-next'

withDefaults(
  defineProps<{
    label: string
    count: number
    top?: string
    kind?: 'deck' | 'extra' | 'gy' | 'banish'
    owner?: 'opponent' | 'player'
  }>(),
  {
    kind: 'deck',
    owner: 'player',
  },
)
</script>

<template>
  <div
    class="field-pile"
    :class="[`pile-${kind}`, `owner-${owner}`]"
    :title="`${label}: ${count} cartas`"
  >
    <div class="pile-stack">
      <img
        v-if="top && (kind === 'gy' || kind === 'banish')"
        :src="top"
        alt=""
        class="pile-top"
        draggable="false"
      />
      <span v-else class="pile-back" aria-hidden="true">
        <span class="pile-back-ring"><Sparkles class="size-[55%]" /></span>
      </span>
      <span class="pile-count">{{ count }}</span>
    </div>
    <span class="pile-label">{{ label }}</span>
  </div>
</template>

<style scoped>
.field-pile {
  position: relative;
  display: flex;
  min-width: 0;
  height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.22rem;
  padding: 0.15rem 0.1rem;
  user-select: none;
}

.pile-stack {
  position: relative;
  height: 62%;
  max-height: 4.1rem;
  aspect-ratio: 813 / 1185;
  flex-shrink: 0;
  border-radius: 0.2rem;
  box-shadow:
    1px 1px 0 -0.5px #241738,
    2px 2px 0 -1px #1a102b,
    3px 3px 0 -1.5px #120b1f,
    0 8px 14px -6px rgba(0, 0, 0, 0.9);
}

.pile-back,
.pile-top {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 0.2rem;
}

.pile-back {
  border: 1px solid rgba(217, 182, 95, 0.42);
  background:
    repeating-linear-gradient(
      45deg,
      rgba(217, 182, 95, 0.07) 0,
      rgba(217, 182, 95, 0.07) 1px,
      transparent 1px,
      transparent 5px
    ),
    radial-gradient(circle at 50% 42%, rgba(139, 92, 246, 0.38), transparent 62%),
    linear-gradient(160deg, #1b1233, #0a0714 70%);
}

.pile-back-ring {
  display: grid;
  width: 100%;
  height: 100%;
  place-items: center;
  color: #d9b65f;
}

.pile-top {
  object-fit: cover;
  border: 1px solid rgba(217, 182, 95, 0.45);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08);
}

.pile-extra .pile-stack {
  box-shadow:
    1px 1px 0 -0.5px #2a1b44,
    2px 2px 0 -1px #1f1335,
    3px 3px 0 -1.5px #150d26,
    4px 4px 0 -2px #0e081a,
    0 8px 14px -6px rgba(0, 0, 0, 0.9);
}

.pile-extra .pile-back {
  background:
    repeating-linear-gradient(
      45deg,
      rgba(192, 132, 252, 0.12) 0,
      rgba(192, 132, 252, 0.12) 1px,
      transparent 1px,
      transparent 5px
    ),
    radial-gradient(circle at 50% 42%, rgba(217, 182, 95, 0.32), transparent 62%),
    linear-gradient(160deg, #251340, #0a0714 70%);
}

.pile-gy .pile-stack,
.pile-banish .pile-stack {
  filter: saturate(0.92);
}

.pile-banish .pile-top,
.pile-banish .pile-back {
  border-color: rgba(244, 114, 182, 0.4);
  box-shadow: 0 0 12px -3px rgba(244, 114, 182, 0.45);
}

.pile-count {
  position: absolute;
  right: -0.32rem;
  top: -0.32rem;
  z-index: 2;
  min-width: 1rem;
  border-radius: 999px;
  border: 1px solid rgba(217, 182, 95, 0.45);
  background: rgba(8, 5, 16, 0.94);
  padding: 0.02rem 0.22rem;
  font-size: 0.46rem;
  font-weight: 800;
  line-height: 1.3;
  text-align: center;
  color: #f5dfa0;
}

.pile-label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.48rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(168, 154, 192, 0.72);
}

.owner-opponent .pile-label {
  color: rgba(203, 178, 232, 0.62);
}

@media (max-width: 640px) {
  .field-pile {
    gap: 0.1rem;
    padding: 0.1rem 0.05rem;
  }

  .pile-label {
    font-size: 0.36rem;
    letter-spacing: 0.02em;
  }

  .pile-count {
    right: -0.22rem;
    top: -0.22rem;
    min-width: 0.8rem;
    padding: 0 0.14rem;
    font-size: 0.36rem;
  }
}
</style>
