const paths = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 5 5',
  sliders: 'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M16 4v4M10 10v4M18 16v4',
  left: 'm15 5-7 7 7 7',
  right: 'm9 5 7 7-7 7',
  heart: 'M12 20S3 14.5 3 8.8A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 2.8C21 14.500 12 20 12 20Z',
  star: 'm12 3 2.700 5.800 6.300.700-4.700 4.300 1.300 6.200-5.600-3.200-5.600 3.200 1.300-6.200L3 9.500l6.300-.700Z',
  pencil: 'M4 20l1-5L16 4l4 4L9 19Zm10-14 4 4',
  store: 'M4 10v10h16V10M3 9l2-5h14l2 5H3Zm7 11v-6h4v6',
  bakery: 'M8 8c2-2 6-2 8 0l-2 7h-4ZM8 8l-5 3 2 6 5-2M16 8l5 3-2 6-5-2',
  pharmacy: 'M4 9h16v11H4ZM6 9V4h12v5M12 11v7M8.500 14.500h7',
  food: 'M5 3v6a2 2 0 0 0 4 0V3M7 3v18M18 21V3c-3 2-4 6-3 11h3',
  dress: 'M9 3v4l2 4-5 10h12L13 11l2-4V3M9 7h6',
  printer: 'M7 9V3h10v6M7 17H4V9h16v8h-3M7 14h10v7H7Z',
}

export type IconName = keyof typeof paths

export default function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg className={`icon icon-${name}`} width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
