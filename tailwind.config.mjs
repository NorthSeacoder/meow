/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				cinnabar: '#FF4C4C',
				glazed: '#FFC64B',
				bamboo: '#5D9C59',
				'moon-white': '#F0F4F7',
				ink: '#2B2B2B',
				'rice-paper': '#FDFBF7',
				ash: '#9E9E9E',
			},
			fontFamily: {
				serif: ['"Noto Serif SC"', '"Songti SC"', '"SimSun"', 'serif'],
				sans: ['"Noto Sans SC"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
			},
		},
	},
	plugins: [],
}
