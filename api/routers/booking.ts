import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { bookings, providers, serviceCategories } from "@db/schema";
import { eq, and, desc } from "drizzle-orm";

export const bookingRouter = createRouter({
  create: publicQuery
    .input(
      z.object({
        customerId: z.number().optional(),
        localCustomerId: z.number().optional(),
        providerId: z.number(),
        serviceCategoryId: z.number(),
        description: z.string().min(10),
        address: z.string().min(5),
        state: z.string(),
        city: z.string(),
        scheduledDate: z.string(),
        amount: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(bookings).values({
        ...input,
        scheduledDate: new Date(input.scheduledDate),
        status: "pending",
        paymentStatus: "pending",
      });
      return { success: true, id: Number(result[0].insertId) };
    }),

  listByCustomer: publicQuery
    .input(
      z.object({
        customerId: z.number().optional(),
        localCustomerId: z.number().optional(),
      })
    )
    .query(async ({ input }) => {
      const db = getDb();
      const conditions = [];
      if (input.customerId) {
        conditions.push(eq(bookings.customerId, input.customerId));
      }
      if (input.localCustomerId) {
        conditions.push(eq(bookings.localCustomerId, input.localCustomerId));
      }

      return db
        .select({
          id: bookings.id,
          description: bookings.description,
          address: bookings.address,
          state: bookings.state,
          city: bookings.city,
          scheduledDate: bookings.scheduledDate,
          status: bookings.status,
          amount: bookings.amount,
          paymentStatus: bookings.paymentStatus,
          createdAt: bookings.createdAt,
          providerName: providers.name,
          providerPhone: providers.phone,
          serviceName: serviceCategories.name,
        })
        .from(bookings)
        .leftJoin(providers, eq(bookings.providerId, providers.id))
        .leftJoin(
          serviceCategories,
          eq(bookings.serviceCategoryId, serviceCategories.id)
        )
        .where(and(...conditions))
        .orderBy(desc(bookings.createdAt));
    }),

  listByProvider: publicQuery
    .input(z.object({ providerId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select({
          id: bookings.id,
          description: bookings.description,
          address: bookings.address,
          state: bookings.state,
          city: bookings.city,
          scheduledDate: bookings.scheduledDate,
          status: bookings.status,
          amount: bookings.amount,
          paymentStatus: bookings.paymentStatus,
          createdAt: bookings.createdAt,
          serviceName: serviceCategories.name,
        })
        .from(bookings)
        .leftJoin(
          serviceCategories,
          eq(bookings.serviceCategoryId, serviceCategories.id)
        )
        .where(eq(bookings.providerId, input.providerId))
        .orderBy(desc(bookings.createdAt));
    }),

  updateStatus: publicQuery
    .input(
      z.object({
        id: z.number(),
        status: z.enum([
          "pending",
          "confirmed",
          "in_progress",
          "completed",
          "cancelled",
        ]),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(bookings)
        .set({ status: input.status })
        .where(eq(bookings.id, input.id));
      return { success: true };
    }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const result = await db
        .select({
          id: bookings.id,
          description: bookings.description,
          address: bookings.address,
          state: bookings.state,
          city: bookings.city,
          scheduledDate: bookings.scheduledDate,
          status: bookings.status,
          amount: bookings.amount,
          paymentStatus: bookings.paymentStatus,
          paymentReference: bookings.paymentReference,
          createdAt: bookings.createdAt,
          providerName: providers.name,
          providerPhone: providers.phone,
          providerEmail: providers.email,
          serviceName: serviceCategories.name,
        })
        .from(bookings)
        .leftJoin(providers, eq(bookings.providerId, providers.id))
        .leftJoin(
          serviceCategories,
          eq(bookings.serviceCategoryId, serviceCategories.id)
        )
        .where(eq(bookings.id, input.id))
        .limit(1);
      return result[0] || null;
    }),

  listAll: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select({
        id: bookings.id,
        description: bookings.description,
        address: bookings.address,
        state: bookings.state,
        city: bookings.city,
        scheduledDate: bookings.scheduledDate,
        status: bookings.status,
        amount: bookings.amount,
        paymentStatus: bookings.paymentStatus,
        createdAt: bookings.createdAt,
        providerName: providers.name,
        serviceName: serviceCategories.name,
      })
      .from(bookings)
      .leftJoin(providers, eq(bookings.providerId, providers.id))
      .leftJoin(
        serviceCategories,
        eq(bookings.serviceCategoryId, serviceCategories.id)
      )
      .orderBy(desc(bookings.createdAt));
  }),
});
