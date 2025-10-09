import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

const projects = defineCollection({
	loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/data/projects' }),
	schema: z.object({
		draft: z.boolean(),
		sortOrder: z.number(),
		name: z.string(),
		description: z.string(),
		shortDescription: z.string(),
		type: z.enum(['Landing Page', 'Website', 'Web App', 'API', 'Mobile App']),
		image: z.object({
			src: z.string(),
			alt: z.string()
		}),
		links: z.object({
			live: z.string().url().optional(),
			code: z.string().url().optional()
		}),
		skills: z.array(z.string()),
		tech: z.array(z.string()),
		timeframe: z.object({
			weeks: z.number(),
			launched: z.string()
		})
	})
})

export const collections = { projects }
