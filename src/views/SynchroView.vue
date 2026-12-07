<script setup lang="ts">
import { Repeat2 } from 'lucide-vue-next'
import SummonPage from '@/components/SummonPage.vue'
import type { SummonGuide } from '@/lib/types'

const guide: SummonGuide = {
  eyebrow: 'Extra Deck · Método 02',
  title: 'Invocación por',
  highlight: 'Sincronía',
  description:
    'Combina un Cantante con uno o más monstruos para igualar exactamente un Nivel. La Sincronía premia el cálculo preciso y es la base de combos rápidos y llenos de opciones.',
  icon: Repeat2,
  accent: '#5eead4',
  deck: 'Sincronía',
  badges: ['1 Cantante + 1 no Cantante', 'Suma de Niveles', 'Invocación Especial'],
  steps: [
    {
      title: 'Consigue un Cantante',
      text: 'Los Monstruos Cantante están marcados con la palabra “Tuner” o “Cantante” en su texto. Necesitas al menos uno boca arriba en tu campo, junto con uno o más monstruos que no sean Cantantes.',
    },
    {
      title: 'Suma los Niveles',
      text: 'Suma los Niveles de todos los materiales. El total debe ser exactamente igual al Nivel del Monstruo de Sincronía que quieres invocar. Si te pasas o te quedas corto, la invocación no es válida.',
    },
    {
      title: 'Realiza la Invocación por Sincronía',
      text: 'Durante tu Main Phase, envía los materiales al Cementerio e invoca el Monstruo de Sincronía desde tu Extra Deck, boca arriba en posición de Ataque o Defensa.',
    },
    {
      title: 'Sigue con tu turno',
      text: 'Es una Invocación Especial: no gasta tu Invocación Normal. Puedes continuar desplegando monstruos, activando cartas o pasando a la Battle Phase.',
    },
  ],
  requirements: [
    'Al menos 1 Monstruo Cantante y 1 monstruo no Cantante boca arriba en tu campo.',
    'La suma de Niveles debe coincidir exactamente con el Nivel del Monstruo de Sincronía.',
    'El Monstruo de Sincronía debe estar en tu Extra Deck.',
    'Una Zona de Monstruos Principal libre.',
  ],
  goldenRule:
    'La suma de Niveles debe ser exacta y los materiales deben estar boca arriba en el campo. Un Cantante no puede hacer todo el trabajo por sí solo: necesita al menos un no Cantante.',
  rules: [
    {
      title: '¿Qué es un Cantante?',
      text: 'Es un monstruo con la palabra “Tuner” o “Cantante” en su texto. Sin un Cantante no puedes realizar una Invocación por Sincronía normal.',
    },
    {
      title: 'Niveles, no Rangos',
      text: 'Los Monstruos Xyz tienen Rango, no Nivel, así que no pueden usarse como material de Sincronía salvo que una carta lo permita. Los Monstruos Link tampoco tienen Nivel.',
    },
    {
      title: 'Materiales boca arriba',
      text: 'Los materiales deben estar boca arriba en el campo. Los monstruos boca abajo no sirven, aunque estén en tu lado del campo.',
    },
    {
      title: 'Sincronía en el turno rival',
      text: 'Normalmente solo puedes invocar por Sincronía durante tu Main Phase. Algunos efectos, como los de Formula Synchron, permiten hacerlo durante el turno del oponente.',
    },
  ],
  example: {
    title: 'Junk Synchron + Speed Warrior = Junk Warrior',
    materials: [
      { name: 'Junk Synchron', detail: 'Cantante · Nv. 3', kind: 'Cantante' },
      { name: 'Speed Warrior', detail: 'No Cantante · Nv. 2', kind: 'Material' },
    ],
    result: {
      name: 'Junk Warrior',
      detail: 'Sincronía · Nv. 5 · 2300 ATK',
      kind: 'Sincronía',
    },
    note: 'Junk Synchron (Nivel 3) y Speed Warrior (Nivel 2) suman 5, el Nivel exacto de Junk Warrior. Ambos van al Cementerio y el Monstruo de Sincronía se invoca desde el Extra Deck. Además, Junk Synchron tiene un efecto al ser Invocado Normalmente que puede recuperar un monstruo de Nivel 2 o menor del Cementerio.',
  },
  mistakes: [
    'Usar monstruos boca abajo como material: deben estar boca arriba.',
    'Sumar mal los Niveles o intentar igualar un Nivel distinto al de la carta.',
    'Pensar que todos los monstruos del campo sirven: los Xyz y Links no tienen Nivel.',
  ],
  tips: [
    'Practica el cálculo de Niveles hasta que sea automático: es la habilidad central de la Sincronía.',
    'Un Cantante versátil y monstruos de varios Niveles te dan acceso a muchas opciones del Extra Deck.',
    'Muchos Monstruos de Sincronía tienen efectos al ser invocados: elige el que mejor encaje con tu jugada.',
  ],
  prev: { to: '/fusion', label: 'Invocación por Fusión' },
  next: { to: '/xyz', label: 'Invocación Xyz' },
}
</script>

<template>
  <SummonPage :guide="guide" />
</template>
