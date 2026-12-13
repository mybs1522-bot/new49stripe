/** @type {import('tailwindcss').Config} */
const base = {
        theme: {
          extend: {
            fontFamily: {
              sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
              display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
              serif: ['Playfair Display', 'serif'],
              mono: ['JetBrains Mono', 'monospace'],
              heading: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
              hand: ['"Caveat"', 'cursive'],
            },
            colors: {
              grid: '#e4e4e7',
              glass: {
                100: 'rgba(255, 255, 255, 0.7)',
                200: 'rgba(255, 255, 255, 0.9)',
                300: 'rgba(255, 255, 255, 0.95)',
                border: 'rgba(0, 0, 0, 0.05)',
              },
              brand: {
                accent: '#3b82f6',
                primary: '#2563eb',
                dark: '#0f172a',
                success: '#10b981',
              },
              background: 'hsl(var(--background))',
              foreground: 'hsl(var(--foreground))',
              card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
              primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
              secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
              muted: { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
              accent: { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
              destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
              border: 'hsl(var(--border))',
              input: 'hsl(var(--input))',
              ring: 'hsl(var(--ring))',
            },
            boxShadow: {
              'glow': '0 0 20px rgba(37, 99, 235, 0.3)',
              'glow-lg': '0 0 40px rgba(37, 99, 235, 0.5)',
              'soft': '0 2px 40px rgba(0,0,0,0.06)',
              'lift': '0 20px 60px rgba(0,0,0,0.1)',
              'premium': '0 25px 80px -12px rgba(0,0,0,0.15)',
              'card': '0 4px 24px rgba(0,0,0,0.06)',
            },
            animation: {
              'marquee': 'marquee var(--duration) infinite linear',
              'marquee-vertical': 'marquee-vertical var(--duration) linear infinite',
            },
            keyframes: {
              marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(calc(-100% - var(--gap)))' } },
              'marquee-vertical': { from: { transform: 'translateY(0)' }, to: { transform: 'translateY(calc(-100% - var(--gap)))' } },
            },
          }
        }
      };

export default {
  ...base,
  content: ['./index.html', './*.{ts,tsx}', './pages/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './contexts/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}', './services/**/*.{ts,tsx}'],
};
