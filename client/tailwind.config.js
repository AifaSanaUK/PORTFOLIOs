/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'hacker-green': '#0f0',
                'hacker-bg': '#0a0a0a',
                'hacker-text': '#00ff00',
            },
            fontFamily: {
                mono: ['"Courier Prime"', 'monospace'],
            },
            backgroundImage: {
                'grid-pattern': "linear-gradient(to right, #111 1px, transparent 1px), linear-gradient(to bottom, #111 1px, transparent 1px)",
            }
        },
    },
    plugins: [],
}
