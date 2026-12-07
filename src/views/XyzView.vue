<script setup lang="ts">
import { Hexagon } from 'lucide-vue-next'
import SummonPage from '@/components/SummonPage.vue'
import type { SummonGuide } from '@/lib/types'

const guide: SummonGuide = {
  eyebrow: 'Extra Deck · Método 03',
  title: 'Invocación',
  highlight: 'Xyz',
  description:
    'Apila monstruos del mismo Nivel y desprende sus materiales para activar efectos. El Xyz es directo, económico en cartas y una excelente escuela para entender el valor de los recursos.',
  icon: Hexagon,
  accent: '#fbbf24',
  deck: 'Xyz',
  badges: ['Mismo Nivel', 'Se apilan', 'Desprender materiales'],
  steps: [
    {
      title: 'Iguala el Nivel',
      text: 'Necesitas dos o más monstruos boca arriba en tu campo con el mismo Nivel. La carta del Monstruo Xyz indica cuántos materiales y de qué Nivel los necesita.',
    },
    {
      title: 'Apila los materiales',
      text: 'Coloca los monstruos uno encima de otro: se convierten en Materiales Xyz. El Monstruo Xyz se invoca encima de esa pila desde tu Extra Deck.',
    },
    {
      title: 'Invoca en posición de Ataque o Defensa',
      text: 'El Monstruo Xyz aparece boca arriba en una Zona de Monstruos Principal. Es una Invocación Especial, así que no consume tu Invocación Normal y puedes seguir jugando.',
    },
    {
      title: 'Desprende para activar efectos',
      text: 'Muchos Monstruos Xyz tienen efectos que se activan desprendiendo uno o más Materiales Xyz. Al desprenderlos, esos materiales se mandan al Cementerio (salvo que la carta indique otra cosa).',
    },
  ],
  requirements: [
    'Dos o más monstruos boca arriba con el mismo Nivel, según indique la carta.',
    'El Monstruo Xyz debe estar en tu Extra Deck.',
    'Una Zona de Monstruos Principal libre.',
    'Suficientes materiales para el coste de los efectos que quieras usar.',
  ],
  goldenRule:
    'El Rango no es un Nivel. Un Monstruo Xyz no tiene Nivel, por lo que no puede usarse para una Invocación por Sincronía salvo que una carta lo permita.',
  rules: [
    {
      title: 'Rango vs. Nivel',
      text: 'Los Monstruos Xyz tienen Rango, representado con estrellas negras o doradas. Ese Rango no cuenta como Nivel para otros métodos de invocación.',
    },
    {
      title: 'Los materiales salen del campo',
      text: 'Mientras son Materiales Xyz, esos monstruos no se consideran monstruos en el campo: no pueden atacar, no pueden ser seleccionados como monstruos y sus efectos no están activos.',
    },
    {
      title: 'Desprender no es destruir',
      text: 'Desprender un material no destruye ni niega nada: simplemente lo envía al Cementerio como coste. Algunos efectos se activan cuando un material es desprendido.',
    },
    {
      title: 'Sin límite inherente',
      text: 'Puedes realizar varias Invocaciones Xyz en el mismo turno si tienes los materiales y las zonas necesarias. El límite lo ponen las cartas, no el método.',
    },
  ],
  example: {
    title: 'Gagaga Magician + Gagaga Girl = Number 39: Utopia',
    materials: [
      { name: 'Gagaga Magician', detail: 'Nv. 4 por efecto', kind: 'Material' },
      { name: 'Gagaga Girl', detail: 'Nv. 4 por efecto', kind: 'Material' },
    ],
    result: {
      name: 'Number 39: Utopia',
      detail: 'Xyz · Rango 4 · 2500 ATK',
      kind: 'Xyz',
    },
    note: 'Gagaga Girl copia el Nivel de otro monstruo Gagaga, y Gagaga Magician puede convertirse en Nivel 4. Con dos monstruos de Nivel 4 en el campo, los apilas y realizas la Invocación Xyz de Utopia. Después puedes desprender un material para negar un ataque.',
  },
  mistakes: [
    'Confundir Rango con Nivel e intentar usar un Xyz como material de Sincronía.',
    'Pensar que los Materiales Xyz siguen en el campo o que sus efectos están activos.',
    'Olvidar que los materiales deben estar boca arriba en el campo.',
  ],
  tips: [
    'Antes de invocar, decide qué efecto vas a usar: a veces conviene guardar los materiales.',
    'Los Monstruos Xyz de Rango 4 y Rango 2 son muy comunes y ofrecen respuestas para casi cualquier situación.',
    'Aprende a distinguir costes y efectos: desprender un material suele ser un coste, no el efecto en sí.',
  ],
  prev: { to: '/sincronia', label: 'Invocación por Sincronía' },
  next: { to: '/pendulo', label: 'Invocación por Péndulo' },
}
</script>

<template>
  <SummonPage :guide="guide" />
</template>
