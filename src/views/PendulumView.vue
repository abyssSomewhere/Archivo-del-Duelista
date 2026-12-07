<script setup lang="ts">
import { Orbit } from 'lucide-vue-next'
import SummonPage from '@/components/SummonPage.vue'
import type { SummonGuide } from '@/lib/types'

const guide: SummonGuide = {
  eyebrow: 'Extra Deck · Método 04',
  title: 'Invocación por',
  highlight: 'Péndulo',
  description:
    'Coloca dos Monstruos de Péndulo como Escalas y abre una ventana entre ellas para invocar varios monstruos de una sola vez. Es el método más explosivo y el que mejor recompensa la planificación.',
  icon: Orbit,
  accent: '#fb923c',
  deck: 'Péndulo',
  badges: ['Dos Escalas', 'Invocación múltiple', 'Monstruos al Extra Deck'],
  steps: [
    {
      title: 'Coloca las Escalas',
      text: 'Los Monstruos de Péndulo pueden colocarse boca arriba en tus Zonas de Péndulo, una a cada lado. Allí se tratan como cartas Mágicas Continuas, no como monstruos.',
    },
    {
      title: 'Comprueba los Niveles',
      text: 'Cada Monstruo de Péndulo tiene una Escala. Una vez por turno, durante tu Main Phase, puedes realizar una Invocación por Péndulo: invocas monstruos cuyos Niveles estén estrictamente entre las dos Escalas.',
    },
    {
      title: 'Invoca a todos los que puedas',
      text: 'La Invocación por Péndulo puede traer varios monstruos a la vez: desde tu mano y, si están boca arriba, desde tu Extra Deck. Necesitas zonas libres para cada uno.',
    },
    {
      title: 'Aprovecha el Extra Deck',
      text: 'Si un Monstruo de Péndulo en el campo es destruido, va boca arriba a tu Extra Deck en lugar del Cementerio. Desde allí puede volver al campo en una futura Invocación por Péndulo.',
    },
  ],
  requirements: [
    'Dos Monstruos de Péndulo colocados en tus dos Zonas de Péndulo.',
    'Escalas distintas, con al menos un Nivel entre ellas.',
    'Monstruos en la mano con Niveles estrictamente entre las Escalas.',
    'Zonas de Monstruos libres suficientes para los monstruos que quieras invocar.',
  ],
  goldenRule:
    'Los Niveles deben quedar estrictamente entre las Escalas: con Escala 2 y 7 puedes invocar Niveles 3, 4, 5 y 6. Nunca 2 ni 7. Y solo puedes realizar una Invocación por Péndulo por turno.',
  rules: [
    {
      title: 'Las Escalas mandan',
      text: 'La Escala de cada Monstruo de Péndulo está impresa en la carta. Cuanto más amplio sea el rango entre ambas, más monstruos podrás invocar de una vez.',
    },
    {
      title: 'No consume la Invocación Normal',
      text: 'La Invocación por Péndulo es una Invocación Especial. Puedes realizarla y además hacer tu Invocación Normal ese mismo turno.',
    },
    {
      title: 'Destruir no es lo mismo que usar',
      text: 'Un Monstruo de Péndulo destruido en el campo va boca arriba al Extra Deck. Si se usa como material o se descarta, va al Cementerio.',
    },
    {
      title: 'Las Zonas de Péndulo',
      text: 'Las Zonas de Péndulo ocupan espacios de Mágicas y Trampas. Colocar un Monstruo de Péndulo allí puede competir con tus otras cartas de Magia y Trampa.',
    },
  ],
  example: {
    title: 'Escala 2 y Escala 7: una ventana de Niveles 3 a 6',
    materials: [
      { name: 'Monstruo de Péndulo', detail: 'Escala 2', kind: 'Zona izquierda' },
      { name: 'Monstruo de Péndulo', detail: 'Escala 7', kind: 'Zona derecha' },
      { name: 'Monstruo Nv. 3', detail: 'En la mano', kind: 'Se invoca' },
      { name: 'Monstruo Nv. 5', detail: 'En la mano', kind: 'Se invoca' },
    ],
    result: {
      name: 'Invocación múltiple',
      detail: '2 monstruos a la vez',
      kind: 'Péndulo',
    },
    note: 'Con Escala 2 y Escala 7, la ventana válida son los Niveles 3, 4, 5 y 6. Puedes invocar de una sola vez todos los monstruos de tu mano que estén dentro de ese rango, además de los Monstruos de Péndulo boca arriba de tu Extra Deck. Después aún puedes realizar tu Invocación Normal.',
  },
  mistakes: [
    'Incluir monstruos cuyo Nivel sea igual a una de las Escalas.',
    'Creer que la Invocación por Péndulo utiliza la Invocación Normal: es una Invocación Especial.',
    'Olvidar que los Monstruos de Péndulo destruidos van al Extra Deck boca arriba, no al Cementerio.',
  ],
  tips: [
    'Calcula los Niveles disponibles antes de comprometer tu mano: el Péndulo castiga la improvisación.',
    'Planifica el espacio: las Zonas de Péndulo compiten con tus Mágicas y Trampas.',
    'Los Monstruos de Péndulo también funcionan como monstruos normales para otros métodos de invocación.',
  ],
  prev: { to: '/xyz', label: 'Invocación Xyz' },
  next: { to: '/link', label: 'Invocación por Link' },
}
</script>

<template>
  <SummonPage :guide="guide" />
</template>
