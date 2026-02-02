/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pitpn: {
          dark: '#0a0e17',
          surface: '#111827',
          card: '#1a2234',
          border: '#2d3748',
          muted: '#6b7280',
          accent: '#3b82f6',
          emerald: '#10b981',
          amber: '#f59e0b',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh': 'linear-gradient(135deg, #0a0e17 0%, #1a2234 50%, #0f172a 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glow': '0 0 40px -10px rgba(59, 130, 246, 0.4)',
      },
    },
  },
  plugins: [],
}
