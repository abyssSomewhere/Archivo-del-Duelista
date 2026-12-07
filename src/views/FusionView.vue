<script setup lang="ts">
import { GitMerge } from 'lucide-vue-next'
import SummonPage from '@/components/SummonPage.vue'
import type { SummonGuide } from '@/lib/types'

const guide: SummonGuide = {
  eyebrow: 'Extra Deck · Método 01',
  title: 'Invocación por',
  highlight: 'Fusión',
  description:
    'Une dos o más monstruos concretos mediante una carta de Fusión para traer al campo un monstruo poderoso del Extra Deck. Es el método clásico, pero sigue siendo uno de los más flexibles del juego.',
  icon: GitMerge,
  accent: '#c084fc',
  deck: 'Fusión',
  badges: ['Carta de Fusión', 'Materiales al Cementerio', 'Desde el Extra Deck'],
  steps: [
    {
      title: 'Reúne los materiales exactos',
      text: 'La carta de Fusión indica qué monstruos necesita: por nombre, Tipo, Atributo, Nivel o cualquier otro criterio. Salvo que el efecto diga lo contrario, los materiales deben estar en tu mano o en tu campo.',
    },
    {
      title: 'Activa la carta de Fusión',
      text: 'Polymerization es la más conocida. Necesitas tener la carta de Fusión y todos los materiales disponibles para activarla o resolver su efecto. Algunas cartas de Fusión se activan desde la mano, el campo o incluso el Cementerio.',
    },
    {
      title: 'Envía los materiales al Cementerio',
      text: 'Al resolver el efecto, los materiales se mandan al Cementerio y el Monstruo de Fusión se invoca desde tu Extra Deck. Los materiales no se quedan en el campo.',
    },
    {
      title: 'Coloca el monstruo en el campo',
      text: 'El Monstruo de Fusión aparece boca arriba en posición de Ataque o Defensa en una Zona de Monstruos Principal libre. Es una Invocación Especial: no consume tu Invocación Normal.',
    },
  ],
  requirements: [
    'Una carta o efecto que realice una Invocación por Fusión.',
    'Todos los materiales indicados, en la mano o en el campo.',
    'El Monstruo de Fusión debe estar en tu Extra Deck.',
    'Una Zona de Monstruos Principal libre.',
  ],
  goldenRule:
    'La Invocación por Fusión ocurre cuando se resuelve la carta o el efecto. Si la invocación es negada, los materiales enviados no vuelven a la mano.',
  rules: [
    {
      title: 'La carta manda',
      text: 'Cada Monstruo de Fusión lista sus propios materiales. Puedes usar sustitutos solo si una carta lo permite expresamente: no vale cualquier monstruo parecido.',
    },
    {
      title: 'Sin límite por turno',
      text: 'La Invocación por Fusión no tiene un límite inherente. Si tienes cartas y materiales suficientes, puedes realizar varias en el mismo turno.',
    },
    {
      title: 'Materiales que activan efectos',
      text: 'Muchos monstruos tienen efectos cuando son usados como material de Fusión. Léelos: a veces el verdadero valor del combo está en lo que ocurre al enviarlos al Cementerio.',
    },
    {
      title: 'Fusión por contacto',
      text: 'Algunos arquetipos, como los HERO Neos o los Gladiator Beast, pueden invocar por Fusión sin Polymerization si sus propios efectos lo permiten.',
    },
  ],
  example: {
    title: 'Elemental HERO Flame Wingman con Polymerization',
    materials: [
      { name: 'Elemental HERO Avian', detail: 'Monstruo Normal · Nv. 3', kind: 'Material' },
      { name: 'Elemental HERO Burstinatrix', detail: 'Monstruo Normal · Nv. 3', kind: 'Material' },
      { name: 'Polymerization', detail: 'Mágica Normal', kind: 'Carta de Fusión' },
    ],
    result: {
      name: 'Elemental HERO Flame Wingman',
      detail: 'Fusión · Nv. 6 · 2100 ATK',
      kind: 'Fusión',
    },
    note: 'Tienes Avian, Burstinatrix y Polymerization en la mano. Activas Polymerization, envías los dos HERO al Cementerio y Flame Wingman aparece en tu Zona de Monstruos. Como fue una Invocación Especial, todavía puedes realizar tu Invocación Normal ese turno.',
  },
  mistakes: [
    'Intentar usar materiales que no están ni en la mano ni en el campo, salvo que el efecto lo permita.',
    'Olvidar que la carta de Fusión debe estar disponible para activarse o resolverse.',
    'Creer que cualquier monstruo sirve: los materiales deben cumplir exactamente lo que pide la carta.',
  ],
  tips: [
    'La consistencia es clave: busca cartas que te permitan acceder a Polymerization o a materiales compatibles.',
    'Lee el texto completo de las cartas de Fusión modernas; muchas buscan materiales directamente del Deck.',
    'Aprende qué efectos se activan cuando un monstruo es usado como material: ahí se esconden los mejores combos.',
  ],
  next: { to: '/sincronia', label: 'Invocación por Sincronía' },
}
</script>

<template>
  <SummonPage :guide="guide" />
</template>
