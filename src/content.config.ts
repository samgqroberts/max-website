import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { homeSchema } from './content/home-schema';

const home = defineCollection({
  loader: glob({ base: './src/content', pattern: 'home.md' }),
  schema: ({ image }) => homeSchema(image),
});

export const collections = { home };
