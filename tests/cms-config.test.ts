import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { z } from 'astro/zod';
import { parse } from 'yaml';
import { homeSchema } from '../src/content/home-schema';

// Max edits src/content/home.md through Pages CMS, and the site build validates it against homeSchema.
// If the two disagree, a CMS edit can break the deploy (or a schema field becomes uneditable),
// so this test holds .pages.yml and the schema to the same shape.

type CmsField = {
  name: string;
  type: string;
  required?: boolean;
  list?: unknown;
  fields?: CmsField[];
  options?: { values?: Array<string | { value: string }> };
};

const cmsConfig = parse(readFileSync(new URL('../.pages.yml', import.meta.url), 'utf8'));
const homeEntry = cmsConfig.content.find((entry: { name: string }) => entry.name === 'home');
// The markdown body is the `body` field in Pages CMS; it is not part of the frontmatter schema.
const cmsFrontmatterFields: CmsField[] = homeEntry.fields.filter((field: CmsField) => field.name !== 'body');
const schema = homeSchema(() => z.string());

function unwrapOptional(schema: z.ZodType): { inner: z.ZodType; optional: boolean } {
  return schema instanceof z.ZodOptional
    ? { inner: schema.unwrap() as z.ZodType, optional: true }
    : { inner: schema, optional: false };
}

function expectFieldsMatch(cmsFields: CmsField[], objectSchema: z.ZodObject, path: string) {
  const schemaKeys = Object.keys(objectSchema.shape).sort();
  const cmsKeys = cmsFields.map((field) => field.name).sort();
  expect(cmsKeys, `field names at ${path}`).toEqual(schemaKeys);

  for (const field of cmsFields) {
    const fieldPath = `${path}.${field.name}`;
    const { inner, optional } = unwrapOptional(objectSchema.shape[field.name] as z.ZodType);
    expect(!!field.required, `${fieldPath} required`).toBe(!optional);

    const isList = field.list !== undefined && field.list !== false;
    expect(isList, `${fieldPath} list`).toBe(inner instanceof z.ZodArray);
    const element = inner instanceof z.ZodArray ? (inner.element as z.ZodType) : inner;

    if (field.type === 'object') {
      expect(element, `${fieldPath} is an object in the schema`).toBeInstanceOf(z.ZodObject);
      expectFieldsMatch(field.fields!, element as z.ZodObject, fieldPath);
    }
    if (field.type === 'select') {
      expect(element, `${fieldPath} is an enum in the schema`).toBeInstanceOf(z.ZodEnum);
      const cmsValues = field.options!.values!.map((value) => (typeof value === 'string' ? value : value.value));
      expect(cmsValues.sort(), `${fieldPath} values`).toEqual([...(element as z.ZodEnum).options].sort());
    }
  }
}

test('Pages CMS fields match the content schema', () => {
  expect(homeEntry.path).toBe('src/content/home.md');
  expectFieldsMatch(cmsFrontmatterFields, schema, 'home');
});

test('Pages CMS exposes the markdown body as a required rich-text field', () => {
  const body = homeEntry.fields.find((field: CmsField) => field.name === 'body');
  expect(body).toMatchObject({ type: 'rich-text', required: true, options: { format: 'markdown' } });
});
