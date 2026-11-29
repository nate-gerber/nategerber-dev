import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per event in src/content/events/.
// Dates are plain days (2027-04-10), read in site.timeZone.
const events = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		endDate: z.coerce.date().optional(), // for events that run more than one day
		time: z.string().optional(), // e.g. "6–9 pm"
		place: z.string().optional(),
		role: z.string().optional(), // what you did, e.g. "Founder and board chair"
		summary: z.string(), // one or two sentences
		url: z.string().url().optional(), // tickets, RSVP or event page
		results: z.string().optional(), // add after it happens: turnout, money raised
	}),
});

// One Markdown file per piece in src/content/writing/.
const writing = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
	schema: z.object({
		title: z.string(),
		kind: z.enum(['satire', 'article', 'stand-up']),
		outlet: z.string().optional(), // e.g. "Inklings"
		date: z.coerce.date(),
		url: z.string().url().optional(),
		note: z.string().optional(), // one line
		draft: z.boolean().default(false), // drafts are left off the site
	}),
});

export const collections = { events, writing };
