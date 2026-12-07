<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div
    :class="
      cn(
        'rounded-xl border border-border bg-card/70 text-card-foreground shadow-[0_20px_60px_-40px_rgba(0,0,0,0.9)] backdrop-blur-sm',
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
