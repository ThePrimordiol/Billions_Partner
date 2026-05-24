import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { serviceCategories } from "@db/schema";
import { eq } from "drizzle-orm";

export const serviceRouter = createRouter({
  list: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(serviceCategories);
  }),

  getBySlug: publicQuery
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const result = await db
        .select()
        .from(serviceCategories)
        .where(eq(serviceCategories.slug, input.slug))
        .limit(1);
      return result[0] || null;
    }),
});
