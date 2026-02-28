/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                beige: '#F5F0E8',
                khaki: '#E8DFD0',
                'warm-white': '#FAF8F5',
                brown: {
                    DEFAULT: '#8B7355',
                    dark: '#6B5B45',
                    light: '#A0845C',
                },
                'warm-grey': {
                    DEFAULT: '#6B7280',
                    light: '#9CA3AF',
                },
                accent: '#A0845C',
                text: '#1A1A1A',
            },
            fontFamily: {
                heading: ['Playfair Display', 'serif'],
                body: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'warm': '0 4px 20px rgba(139, 115, 85, 0.08)',
                'warm-lg': '0 10px 40px rgba(139, 115, 85, 0.12)',
                'warm-xl': '0 20px 60px rgba(139, 115, 85, 0.15)',
            },
        },
    },
    plugins: [],
}
