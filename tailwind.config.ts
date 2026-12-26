import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { navy: '#06285f', deep: '#031d4b', gold: '#f5b719', pale: '#f4f7fc' }, boxShadow: { soft: '0 5px 18px rgba(8,35,83,.10)' } } },
  plugins: [],
}
export default config
