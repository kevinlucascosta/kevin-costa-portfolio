export const motion = {
  duration: { micro: 0.2, component: 0.55, section: 1.1 },
  ease: {
    entrada: [0.16, 1, 0.3, 1] as const,
    saida: [0.7, 0, 0.84, 0] as const,
    estrutural: [0.65, 0, 0.35, 1] as const
  },
  distance: { small: 8, medium: 16, large: 24 }
} as const

export function graphemes(text: string): string[] {
  if ('Segmenter' in Intl) {
    const Segmenter = (Intl as typeof Intl & { Segmenter: new (locales?: string | string[], options?: { granularity: 'grapheme' }) => { segment(value: string): Iterable<{ segment: string }> } }).Segmenter
    return Array.from(new Segmenter('pt-BR', { granularity: 'grapheme' }).segment(text), item => item.segment)
  }
  return Array.from(text)
}
