import { z } from 'zod';
import { insertSpecialistSchema, specialists } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  specialists: {
    list: {
      method: 'GET' as const,
      path: '/api/specialists',
      input: z.object({
        search: z.string().optional(),
        industry: z.string().optional(),
        city: z.string().optional(),
        isRemote: z.string().optional(), // boolean passed as string in query
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof specialists.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/specialists/:id',
      responses: {
        200: z.custom<typeof specialists.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/specialists',
      input: insertSpecialistSchema,
      responses: {
        201: z.custom<typeof specialists.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type SpecialistInput = z.infer<typeof api.specialists.create.input>;
export type SpecialistResponse = z.infer<typeof api.specialists.create.responses[201]>;
