// 1. Import utilities from `astro:content`
import { z, defineCollection } from 'astro:content';
export const collections = {
  'services': defineCollection({
    schema: z.object({
      title: z.string(),
      role: z.array(z.string()),
      tags: z.array(z.string()),
      image: z.string().optional(),
      description: z.string(),
    }),
  }),
  'team': defineCollection({
    schema: z.object({
      isDraft: z.boolean().default(false),
      description: z.string(),
      title: z.string(),
      sortOrder: z.number().optional(),
      image: z.object({
        src: z.string(),
        alt: z.string(),
      }),
      author: z.string().default('Jabodent'),
      tags: z.array(z.string()),
      // An optional frontmatter property. Very common!
      footnote: z.string().optional(),
      // In frontmatter, dates written without quotes around them are interpreted as Date objects
      publishDate: z.date().optional(),
      // You can also transform a date string (e.g. "2022-07-08") to a Date object
      // publishDate: z.string().transform((str) => new Date(str)),
      // Advanced: Validate that the string is also an email
      authorContact: z.string().email().optional(),
      // Advanced: Validate that the string is also a URL
      // canonicalURL: z.string().url(),
    }),
  }),
};