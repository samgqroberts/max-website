import { z } from 'astro/zod';

// The schema for src/content/home.md — the single file Max edits through Pages CMS.
// Every key here must have a matching field in .pages.yml (enforced by tests/cms-config.test.ts),
// so an edit made in the CMS can never produce content the build rejects.
//
// `image` is injected by Astro's content layer; tests pass a stand-in.
export function homeSchema<TImage extends z.ZodType>(image: () => TImage) {
  return z
    .object({
      name: z.string().min(1),
      credentials: z.string().min(1),
      practiceName: z.string().min(1),
      tagline: z.string().min(1),
      seoDescription: z.string().min(1).max(160),
      photo: image().optional(),
      intro: z.string().min(1),
      clientStatus: z.enum(['accepting', 'waitlist', 'not_accepting']),
      helpWith: z.array(z.string().min(1)).min(1),
      approachIntro: z.string().min(1),
      approaches: z
        .array(z.object({ name: z.string().min(1), description: z.string().min(1) }).strict())
        .min(1),
      details: z
        .array(z.object({ heading: z.string().min(1), text: z.string().min(1) }).strict())
        .min(1),
      office: z
        .object({
          street: z.string().min(1),
          city: z.string().min(1),
          state: z.string().length(2),
          zip: z.string().regex(/^\d{5}$/),
        })
        .strict(),
      contactNote: z.string().min(1),
      email: z.email(),
      phone: z.string().regex(/^\(\d{3}\) \d{3}-\d{4}$/),
      psychologyTodayUrl: z.url(),
      license: z.object({ state: z.string().min(1), number: z.string().min(1) }).strict(),
    })
    .strict();
}
