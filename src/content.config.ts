import { defineCollection} from 'astro:content';
import { z } from 'astro/zod'
import { glob } from 'astro/loaders';

// One JSON file per product category in src/content/products/.
// The file name (without .json) is the URL slug, e.g. boegesveller -> /produkt/boegesveller
const products = defineCollection({
  loader: glob({ base: './src/content/products', pattern: '**/*.json' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Wood species (Danish), e.g. "Amerikansk valnød". Emitted as schema.org `material`
    // on the product page. Optional: omit for categories spanning multiple species.
    material: z.string().optional(),
    // Optional longer body shown under the short description on the product page.
    // Each string is one paragraph. Concrete buyer info: dimensions, drying, quality,
    // FSC, origin, use. Written in Peter's voice (see docs/writing-style.md).
    body: z.array(z.string()).default([]),
    // Slugs of related product files (without .json) for internal linking.
    related: z.array(z.string()).default([]),
    seoTitle: z.string(),
    seoDescription: z.string(),
    image: z.string().url().nullable(),
    imageAlt: z.string(),
    order: z.number().default(99),
    gallery: z
      .array(
        z.object({
          src: z.string().url(),
          quality: z.enum(['FAS', '1COM', 'Rustic']).nullable().default(null),
          alt: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { products };
