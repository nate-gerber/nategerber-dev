// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// The canonical address. nategerber.dev redirects to www, so www is the real one.
	// Used for canonical links and social-preview (Open Graph) URLs.
	site: 'https://www.nategerber.dev',

	// Astro downloads the font at build time and serves it from this site,
	// so visitors' browsers never contact a third-party font service.
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'JetBrains Mono',
			cssVariable: '--font-mono',
			weights: ['400 700'], // one variable-font file covers every weight in this range
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			// Shown while the font loads. Astro adjusts its size to match,
			// so the text doesn't jump when JetBrains Mono arrives.
			fallbacks: ['ui-monospace', 'monospace'],
		},
	],
});
