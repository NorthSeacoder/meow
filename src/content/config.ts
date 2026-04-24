import { defineCollection, z } from 'astro:content';

const catsCollection = defineCollection({
  type: 'content', // v2.5.0+; 'content' for markdown/mdx
  schema: z.object({
    id: z.string().optional(), // Often the filename is used, but good to have explicit ID
    name_cn: z.string(),
    name_en: z.string().optional(),
    nicknames: z.array(z.string()).optional(),
    status: z.enum(['in_school', 'graduated', 'suspended', 'meow_planet']),
    campus: z.enum(['north_fourth_ring', 'xueyuan_road', 'waiguan_xiejie', 'other']),
    resident_point: z.string().optional(),
    avatar_url: z.string().optional(),
    photos: z.array(z.string()).optional(),
    physical_traits: z.object({
      coat_color: z.enum(['solid', 'tabby', 'orange', 'cow', 'calico', 'other']),
      gender: z.enum(['male', 'female', 'unknown']),
      is_sterilized: z.boolean().default(false),
      birthday_estimated: z.string().optional(), // YYYY-MM
    }),
    personality: z.object({
      tags: z.array(z.string()).default([]),
      affinity_score: z.number().min(0).max(5).default(3),
      danger_score: z.number().min(0).max(5).default(0),
    }),
    relations: z.array(z.object({
      target_cat_id: z.string(),
      relation_type: z.enum(['friend', 'enemy', 'family', 'love']),
      description: z.string().optional(),
    })).optional(),
  }),
});

const articlesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.string(), // YYYY-MM-DD
    author: z.string().default('联大喵星档案'),
    tags: z.array(z.string()).default([]),
    cover_image: z.string().optional(),
  }),
});

export const collections = {
  'cats': catsCollection,
  'articles': articlesCollection,
};
