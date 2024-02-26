import type { Config } from "tailwindcss";

/** @type {import('tailwindcss').Config} */
export default defineConfig({
	darkMode: "class",
	content: ['./src/**/*.{astro,scss,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			screens: {
				"lt-xsm": { max: "320px" },
				xsm: "320px",
				"lt-sm": { max: "640px" },
				sm: "640px",
				"lt-md": { max: "768px" },
				md: "768px",
				"lt-lg": { max: "1024px" },
				lg: "1024px",
				xl: "1280px",
				"2xl": "1680px",
			},
			colors: {
				transparent: "transparent",
				current: "currentColor",

				primary: "#33a6a6",
				secondary: "#fff0b1",
				tertiary: "#b1e5d3",

				translucentLight: "rgba(255, 255, 255, 0.63)",
				translucentDark: "rgba(0, 0, 0, 0.63)",

				black: "#000",
				white: "#fff",
				overlay: "#051431",

				gray: {
					400: "#cbd5e0",
					500: "#a0aec0",
					600: "#718096",
					700: "#4a5568",
				},
			},
			fontFamily: {
				"sans": ["Manrope Variable", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "Noto Sans", "sans-serif", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"],
				"title": ["Playfair Display Variable", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "Noto Sans", "sans-serif", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"],
				
				"playfair": ["Playfair Display Variable", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "Noto Sans", "sans-serif", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"],
				"manrope": ["Manrope Variable", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "Noto Sans", "sans-serif", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"],
			},
			minHeight: {
				"0": "0",
				"1": "1px",
				"300": "300px",
				"400": "400px",
				"450": "450px",
				"500": "500px",
				full: "100%",
				screen: "100vh",
			},
			maxWidth: {
				none: "none",
				xs: "20rem",
				sm: "24rem",
				md: "28rem",
				lg: "32rem",
				xl: "36rem",
				"2xl": "42rem",
				"3xl": "48rem",
				"4xl": "56rem",
				"5xl": "64rem",
				"6xl": "72rem",
				full: "100%",
			},
		},
	},
	plugins: [],
})


function defineConfig(opts: Config) {
	return opts;
}