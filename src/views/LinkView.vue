<script setup lang="ts">
import { Link2 } from 'lucide-vue-next'
import SummonPage from '@/components/SummonPage.vue'
import type { SummonGuide } from '@/lib/types'

const guide: SummonGuide = {
  eyebrow: 'Extra Deck · Método 05',
  title: 'Invocación por',
  highlight: 'Link',
  description:
    'Los Monstruos Link no tienen Nivel ni Defensa: su valor está en sus flechas. Aprende a colocarlos en el campo para abrir zonas, conectar monstruos y desbloquear combos.',
  icon: Link2,
  accent: '#38bdf8',
  deck: 'Link',
  badges: ['Flechas Link', 'Sin DEF', 'Zona Extra'],
  steps: [
    {
      title: 'Reúne los materiales indicados',
      text: 'La carta Link especifica cuántos y qué tipo de monstruos necesita. El número de materiales suele coincidir con su Rating Link: un Link-2 normalmente usa 2 materiales, un Link-3 usa 3, y así sucesivamente.',
    },
    {
      title: 'Elige la zona correcta',
      text: 'El Monstruo Link debe invocarse en una Zona de Monstruos Extra o en una Zona de Monstruos Principal a la que apunte un Monstruo Link que controles.',
    },
    {
      title: 'Invócalo boca arriba en Ataque',
      text: 'Los Monstruos Link no tienen DEF y no pueden estar en posición de Defensa ni boca abajo. Siempre se colocan boca arriba en posición de Ataque.',
    },
    {
      title: 'Usa sus flechas',
      text: 'Las flechas indican las zonas a las que apunta el monstruo. Los monstruos en esas zonas están co-enlazados, y muchos efectos Link dependen de esa conexión.',
    },
  ],
  requirements: [
    'Los materiales indicados en la carta, boca arriba en tu campo salvo que el efecto diga otra cosa.',
    'El Monstruo Link debe estar en tu Extra Deck.',
    'Una Zona de Monstruos Extra libre o una Zona de Monstruos Principal apuntada por un Link.',
    'Un número de materiales válido para su Rating Link o su condición de invocación.',
  ],
  goldenRule:
    'Un Monstruo Link puede usarse como material: cuenta como 1 material, o como su Rating Link completo si la invocación lo permite. No tiene DEF y siempre está en posición de Ataque.',
  rules: [
    {
      title: 'Las flechas importan',
      text: 'Un Monstruo Link apunta a las zonas que indican sus flechas. Esas zonas determinan dónde puedes invocar otros Links y qué monstruos quedan co-enlazados.',
    },
    {
      title: 'Co-enlace',
      text: 'Dos Monstruos Link están co-enlazados si se apuntan mutuamente. Muchos efectos mejoran cuando tienes monstruos co-enlazados, así que la posición es parte del combo.',
    },
    {
      title: 'La Zona de Monstruos Extra',
      text: 'Solo puedes usar una Zona de Monstruos Extra a la vez para tus Invocaciones Especiales desde el Extra Deck. Los demás Links deben ir a zonas apuntadas.',
    },
    {
      title: 'Rating Link',
      text: 'El Rating Link va de 1 a 6 y determina cuántos materiales necesita. Algunas cartas piden “2+ monstruos”, lo que permite usar más materiales de los que indica el Rating.',
    },
  ],
  example: {
    title: 'Tres monstruos con efecto = Decode Talker',
    materials: [
      { name: 'Monstruo con efecto A', detail: 'Boca arriba en el campo', kind: 'Material' },
      { name: 'Monstruo con efecto B', detail: 'Boca arriba en el campo', kind: 'Material' },
      { name: 'Monstruo con efecto C', detail: 'Boca arriba en el campo', kind: 'Material' },
    ],
    result: {
      name: 'Decode Talker',
      detail: 'Link-3 · 2300 ATK',
      kind: 'Link',
    },
    note: 'Decode Talker es un Link-3 que pide “2+ Monstruos con Efecto”. Con tres Monstruos con Efecto en el campo, los envías al Cementerio y lo invocas en la Zona de Monstruos Extra. Sus flechas apuntan hacia arriba, abajo-izquierda y abajo-derecha, abriendo nuevas zonas para tus próximos Links.',
  },
  mistakes: [
    'Intentar invocar un Link en una Zona de Monstruos Principal que no esté apuntada por otro Link.',
    'Colocar un Monstruo Link en Defensa o boca abajo: no es posible.',
    'Contar mal los materiales o ignorar que un Link puede valer su Rating completo.',
  ],
  tips: [
    'Coloca tus Links pensando en las flechas: la posición importa tanto como el monstruo.',
    'Aprende a encadenar Links: un Link-2 puede servir como parte de los materiales de un Link-3.',
    'Los Links son la base de muchos combos modernos; dominar sus zonas te dará una ventaja enorme.',
  ],
  prev: { to: '/pendulo', label: 'Invocación por Péndulo' },
  next: { to: '/', label: 'Volver al inicio' },
}
</script>

<template>
  <SummonPage :guide="guide" />
</template>
