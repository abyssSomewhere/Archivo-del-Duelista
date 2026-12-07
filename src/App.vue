<script setup lang="ts">
import { RouterView } from 'vue-router'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>

<template>
  <div class="relative flex min-h-screen flex-col overflow-x-clip">
    <div class="pointer-events-none fixed inset-0 z-0 grid-pattern opacity-60" aria-hidden="true" />
    <div
      class="pointer-events-none fixed -left-40 top-24 z-0 size-[26rem] rounded-full bg-accent/10 blur-[110px]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none fixed -right-40 top-1/3 z-0 size-[24rem] rounded-full bg-primary/[0.07] blur-[110px]"
      aria-hidden="true"
    />

    <SiteHeader />

    <main class="relative z-10 flex-1">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
.page-enter-active,
.page-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
