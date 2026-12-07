import type { Component } from 'vue'

export interface GuideStep {
  title: string
  text: string
}

export interface GuideRule {
  title: string
  text: string
}

export interface ComboCard {
  name: string
  detail: string
  kind?: string
}

export interface SummonExample {
  title: string
  materials: ComboCard[]
  result: ComboCard
  note: string
}

export interface PageLink {
  to: string
  label: string
}

export interface SummonGuide {
  eyebrow: string
  title: string
  highlight: string
  description: string
  icon: Component
  accent: string
  deck: string
  badges: string[]
  steps: GuideStep[]
  requirements: string[]
  goldenRule: string
  rules: GuideRule[]
  example: SummonExample
  mistakes: string[]
  tips: string[]
  prev?: PageLink
  next?: PageLink
}
