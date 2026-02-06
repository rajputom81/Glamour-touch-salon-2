/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{js,jsx}',
		'./components/**/*.{js,jsx}',
		'./app/**/*.{js,jsx}',
		'./src/**/*.{js,jsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			fontFamily: {
				playfair: ['"Playfair Display"', 'serif'],
				poppins: ['Poppins', 'sans-serif'],
				sans: ['Poppins', 'sans-serif'],
			},
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				gold: {
					light: '#F3E5AB', // Vanilla/Cream Gold
					DEFAULT: '#D4AF37', // Metallic Gold
					dark: '#AA8239', // Bronzed Gold
					soft: 'rgba(212, 175, 55, 0.08)',
				},
				offwhite: {
					DEFAULT: '#FAF9F6', // Alabaster (Primary BG)
					light: '#FFFFFF', // Pure White (Elevated Cards)
					dark: '#F3F2EE', // Soft Beige (Sidebar/Dividers)
				},
				luxuryText: '#1C1917', // Deep Stone (More readable than charcoal)
				luxuryTextSecondary: '#57534E', // Warm Stone Gray
				primary: {
					DEFAULT: '#C8A951',
					foreground: '#FFFFFF',
				},
				secondary: {
					DEFAULT: '#F8F6F2',
					foreground: '#1A1A1A',
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))',
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))',
				},
				accent: {
					DEFAULT: '#E5C873',
					foreground: '#1A1A1A',
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))',
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
				},
				'southeast-red': '#C21807',
				'elegant-blue': '#1E3A8A',
				'luxury-orange': '#D97706',
			},
			boxShadow: {
				luxury: '0px 8px 30px rgba(0,0,0,0.08)',
				goldGlow: '0 0 15px rgba(200, 169, 81, 0.3)',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)',
				premium: '10px',
			},
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
};