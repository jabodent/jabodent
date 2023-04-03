// 1. Import utilities from `astro:content`
import { image, z, defineCollection } from 'astro:content';

export const collections = {
  'services': defineCollection({
    schema: z.object({
      title: z.string(),
      description: z.string(),
      sortOrder: z.number().optional(),
      image: z.object({
        src: z.string(),
        alt: z.string(),

        width: z.number().default(300).optional(),
        height: z.number().default(300).optional(),

        format: z.enum([
          'png',
          'jpg',
          'jpeg',
          'tiff',
          'webp',
          'gif',
          'svg',
        ]).optional()
      }),
      draft: z.boolean().default(false),
    }),
  }),
  'team': defineCollection({
    schema: z.object({
      title: z.string(),
      description: z.string(),
      roles: z.array(z.string()),
      nationality: z.string(),
      qualifications: z.array(z.string()),
      sortOrder: z.number().optional(),
      image: z.object({
        src: z.string(),
        alt: z.string(),

        width: z.number().default(300),
        height: z.number().default(300),

        format: z.enum([
          'png',
          'jpg',
          'jpeg',
          'tiff',
          'webp',
          'gif',
          'svg',
        ]).optional()
      }),
      draft: z.boolean().default(false),
      // Advanced: Validate that the string is also a URL
      // canonicalURL: z.string().url(),
    }),
  }),
};