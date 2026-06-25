/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				primary: '#334f2b',
				'on-primary': '#ffffff',
				'primary-container': '#4a6741',
				'on-primary-container': '#c2e4b4',
				'primary-fixed': '#caecbc',
				'primary-fixed-dim': '#afd0a1',
				'on-primary-fixed': '#062104',
				'on-primary-fixed-variant': '#324e2a',
				'inverse-primary': '#afd0a1',

				secondary: '#964824',
				'on-secondary': '#ffffff',
				'secondary-container': '#fd9a6f',
				'on-secondary-container': '#76300d',
				'secondary-fixed': '#ffdbcd',
				'secondary-fixed-dim': '#ffb597',
				'on-secondary-fixed': '#360f00',
				'on-secondary-fixed-variant': '#77320e',

				tertiary: '#274b67',
				'on-tertiary': '#ffffff',
				'tertiary-container': '#406380',
				'on-tertiary-container': '#bcdeff',
				'tertiary-fixed': '#cce5ff',
				'tertiary-fixed-dim': '#a7caec',
				'on-tertiary-fixed': '#001e31',
				'on-tertiary-fixed-variant': '#254a66',

				error: '#ba1a1a',
				'on-error': '#ffffff',
				'error-container': '#ffdad6',
				'on-error-container': '#93000a',

				surface: '#fbf9f4',
				'surface-dim': '#dbdad5',
				'surface-bright': '#fbf9f4',
				'surface-container-lowest': '#ffffff',
				'surface-container-low': '#f5f3ee',
				'surface-container': '#f0eee9',
				'surface-container-high': '#eae8e3',
				'surface-container-highest': '#e4e2dd',
				'surface-variant': '#e4e2dd',
				'surface-tint': '#496640',

				'on-surface': '#1b1c19',
				'on-surface-variant': '#434840',
				'inverse-surface': '#30312e',
				'inverse-on-surface': '#f2f1ec',

				outline: '#73796f',
				'outline-variant': '#c3c8bd',

				background: '#fbf9f4',
				'on-background': '#1b1c19'
			},
			borderRadius: {
				sm: '0.25rem',
				DEFAULT: '0.5rem',
				md: '0.75rem',
				lg: '1rem',
				xl: '1.5rem',
				full: '9999px'
			},
			spacing: {
				xs: '4px',
				sm: '12px',
				base: '8px',
				md: '24px',
				lg: '48px',
				xl: '80px',
				gutter: '24px',
				'margin-mobile': '16px',
				'container-max': '1200px'
			},
			fontFamily: {
				heading: ['Quicksand', 'sans-serif'],
				body: ['Work Sans', 'sans-serif']
			},
			fontSize: {
				'headline-xl': ['40px', { lineHeight: '48px', letterSpacing: '-0.02em', fontWeight: '700' }],
				'headline-lg': ['32px', { lineHeight: '40px', letterSpacing: '-0.01em', fontWeight: '600' }],
				'headline-lg-mobile': ['28px', { lineHeight: '36px', fontWeight: '600' }],
				'headline-md': ['24px', { lineHeight: '32px', fontWeight: '600' }],
				'body-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
				'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }],
				'label-md': ['14px', { lineHeight: '20px', letterSpacing: '0.01em', fontWeight: '500' }],
				'label-sm': ['12px', { lineHeight: '16px', fontWeight: '600' }]
			},
			boxShadow: {
				ambient: '0 10px 40px -10px rgba(51, 79, 43, 0.08)',
				'ambient-sm': '0 4px 16px -4px rgba(51, 79, 43, 0.06)',
				'ambient-terracotta': '0 8px 20px rgba(150, 72, 36, 0.06)'
			},
			maxWidth: {
				container: '1200px'
			}
		}
	},
	plugins: []
};
