import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { providers, serviceCategories } from "@db/schema";
import { eq, and, like } from "drizzle-orm";

export const providerRouter = createRouter({
  list: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select({
        id: providers.id,
        name: providers.name,
        email: providers.email,
        phone: providers.phone,
        bio: providers.bio,
        experience: providers.experience,
        state: providers.state,
        city: providers.city,
        address: providers.address,
        latitude: providers.latitude,
        longitude: providers.longitude,
        status: providers.status,
        rating: providers.rating,
        reviewCount: providers.reviewCount,
        completedJobs: providers.completedJobs,
        isAvailable: providers.isAvailable,
        serviceCategoryId: providers.serviceCategoryId,
        createdAt: providers.createdAt,
        serviceName: serviceCategories.name,
      })
      .from(providers)
      .leftJoin(
        serviceCategories,
        eq(providers.serviceCategoryId, serviceCategories.id)
      )
      .where(eq(providers.status, "approved"));
  }),

  listByService: publicQuery
    .input(z.object({ serviceSlug: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const service = await db
        .select()
        .from(serviceCategories)
        .where(eq(serviceCategories.slug, input.serviceSlug))
        .limit(1);

      if (service.length === 0) return [];

      return db
        .select({
          id: providers.id,
          name: providers.name,
          email: providers.email,
          phone: providers.phone,
          bio: providers.bio,
          experience: providers.experience,
          state: providers.state,
          city: providers.city,
          address: providers.address,
          latitude: providers.latitude,
          longitude: providers.longitude,
          status: providers.status,
          rating: providers.rating,
          reviewCount: providers.reviewCount,
          completedJobs: providers.completedJobs,
          isAvailable: providers.isAvailable,
          serviceCategoryId: providers.serviceCategoryId,
          createdAt: providers.createdAt,
          serviceName: serviceCategories.name,
        })
        .from(providers)
        .leftJoin(
          serviceCategories,
          eq(providers.serviceCategoryId, serviceCategories.id)
        )
        .where(
          and(
            eq(providers.serviceCategoryId, service[0].id),
            eq(providers.status, "approved")
          )
        );
    }),

  listByLocation: publicQuery
    .input(
      z.object({
        state: z.string().optional(),
        city: z.string().optional(),
        serviceCategoryId: z.number().optional(),
      })
    )
    .query(async ({ input }) => {
      const db = getDb();
      const conditions = [eq(providers.status, "approved")];

      if (input.state) {
        conditions.push(eq(providers.state, input.state));
      }
      if (input.city) {
        conditions.push(eq(providers.city, input.city));
      }
      if (input.serviceCategoryId) {
        conditions.push(eq(providers.serviceCategoryId, input.serviceCategoryId));
      }

      return db
        .select({
          id: providers.id,
          name: providers.name,
          email: providers.email,
          phone: providers.phone,
          bio: providers.bio,
          experience: providers.experience,
          state: providers.state,
          city: providers.city,
          address: providers.address,
          latitude: providers.latitude,
          longitude: providers.longitude,
          status: providers.status,
          rating: providers.rating,
          reviewCount: providers.reviewCount,
          completedJobs: providers.completedJobs,
          isAvailable: providers.isAvailable,
          serviceCategoryId: providers.serviceCategoryId,
          createdAt: providers.createdAt,
          serviceName: serviceCategories.name,
        })
        .from(providers)
        .leftJoin(
          serviceCategories,
          eq(providers.serviceCategoryId, serviceCategories.id)
        )
        .where(and(...conditions));
    }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const result = await db
        .select({
          id: providers.id,
          name: providers.name,
          email: providers.email,
          phone: providers.phone,
          bio: providers.bio,
          experience: providers.experience,
          state: providers.state,
          city: providers.city,
          address: providers.address,
          latitude: providers.latitude,
          longitude: providers.longitude,
          status: providers.status,
          rating: providers.rating,
          reviewCount: providers.reviewCount,
          completedJobs: providers.completedJobs,
          isAvailable: providers.isAvailable,
          serviceCategoryId: providers.serviceCategoryId,
          createdAt: providers.createdAt,
          serviceName: serviceCategories.name,
        })
        .from(providers)
        .leftJoin(
          serviceCategories,
          eq(providers.serviceCategoryId, serviceCategories.id)
        )
        .where(eq(providers.id, input.id))
        .limit(1);
      return result[0] || null;
    }),

  register: publicQuery
    .input(
      z.object({
        name: z.string().min(2),
        email: z.string().email(),
        phone: z.string().min(10),
        serviceCategoryId: z.number(),
        bio: z.string().optional(),
        experience: z.string().optional(),
        state: z.string(),
        city: z.string(),
        address: z.string().optional(),
        latitude: z.string().optional(),
        longitude: z.string().optional(),
        idType: z.string().optional(),
        idNumber: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(providers).values({
        ...input,
        status: "pending",
        rating: "0.00",
        reviewCount: 0,
        completedJobs: 0,
        isAvailable: true,
      });
      return { success: true, id: Number(result[0].insertId) };
    }),

  search: publicQuery
    .input(
      z.object({
        query: z.string(),
        state: z.string().optional(),
        serviceCategoryId: z.number().optional(),
      })
    )
    .query(async ({ input }) => {
      const db = getDb();
      const conditions = [
        eq(providers.status, "approved"),
        like(providers.name, `%${input.query}%`),
      ];

      if (input.state) {
        conditions.push(eq(providers.state, input.state));
      }
      if (input.serviceCategoryId) {
        conditions.push(eq(providers.serviceCategoryId, input.serviceCategoryId));
      }

      return db
        .select({
          id: providers.id,
          name: providers.name,
          email: providers.email,
          phone: providers.phone,
          bio: providers.bio,
          experience: providers.experience,
          state: providers.state,
          city: providers.city,
          address: providers.address,
          latitude: providers.latitude,
          longitude: providers.longitude,
          status: providers.status,
          rating: providers.rating,
          reviewCount: providers.reviewCount,
          completedJobs: providers.completedJobs,
          isAvailable: providers.isAvailable,
          serviceCategoryId: providers.serviceCategoryId,
          createdAt: providers.createdAt,
          serviceName: serviceCategories.name,
        })
        .from(providers)
        .leftJoin(
          serviceCategories,
          eq(providers.serviceCategoryId, serviceCategories.id)
        )
        .where(and(...conditions));
    }),
});
