/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
    "./index.html",
    "./src/main.jsx",
    "./src/app.jsx",
    "./src/context/**/*.jsx",
    "./src/lib/**/*.js",
    "./src/data/**/*.js",
    "./src/components/MinimalLayout.jsx",
    "./src/components/Preloader.jsx",
    "./src/components/CurveWipe.jsx",
    "./src/components/SiteSkeleton.jsx",
    "./src/components/ScrollRail.jsx",
    "./src/components/cursor/CustomCursor.jsx",
    "./src/pages/MinimalHome.jsx",
    "./src/pages/MinimalProject.jsx",
    "./src/pages/Epoxy.jsx",
    "./src/pages/Boost.jsx",
    "./src/pages/NotFound.jsx",
  ],
  theme: {
  	extend: {
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'rgb(var(--accent-rgb))',
  				foreground: 'hsl(var(--accent-foreground))',
  				hover: 'var(--accent-hover)'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}
