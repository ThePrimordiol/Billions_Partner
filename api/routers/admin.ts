import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import {
  users,
  localUsers,
  providers,
  bookings,
  messages,
  reviews,
  payments,
  contactSubmissions,
  disputes,
  serviceCategories,
} from "@db/schema";
import {
  eq,
  desc,
  count,
  sql,
  and,
} from "drizzle-orm";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const ADMIN_PASSWORD_HASH =
  "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi"; // hash of "01001001"
const JWT_SECRET =
  process.env.LOCAL_AUTH_SECRET || "billions-partner-secret-key-2024";

export const adminRouter = createRouter({
  login: publicQuery
    .input(
      z.object({
        username: z.string(),
        password: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      if (input.username !== "BillionsPartner") {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Invalid credentials",
        });
      }

      const valid = await bcrypt.compare(input.password, ADMIN_PASSWORD_HASH);
      if (!valid) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Invalid credentials",
        });
      }

      const token = jwt.sign(
        { username: input.username, role: "admin" },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      return { success: true, token };
    }),

  // ─── Dashboard Stats ───
  getStats: publicQuery.query(async () => {
    const db = getDb();

    const [totalUsers] = await db
      .select({ count: count() })
      .from(users);
    const [totalLocalUsers] = await db
      .select({ count: count() })
      .from(localUsers);
    const [totalProviders] = await db
      .select({ count: count() })
      .from(providers);
    const [pendingProviders] = await db
      .select({ count: count() })
      .from(providers)
      .where(eq(providers.status, "pending"));
    const [totalBookings] = await db
      .select({ count: count() })
      .from(bookings);
    const [totalRevenue] = await db
      .select({ total: sql<string>`COALESCE(SUM(${payments.amount}), 0)` })
      .from(payments)
      .where(eq(payments.status, "success"));
    const [unreadMessages] = await db
      .select({ count: count() })
      .from(messages)
      .where(eq(messages.isRead, false));
    const [openDisputes] = await db
      .select({ count: count() })
      .from(disputes)
      .where(eq(disputes.status, "open"));

    return {
      totalUsers: (totalUsers?.count || 0) + (totalLocalUsers?.count || 0),
      totalProviders: totalProviders?.count || 0,
      pendingProviders: pendingProviders?.count || 0,
      totalBookings: totalBookings?.count || 0,
      totalRevenue: parseFloat(totalRevenue?.total || "0"),
      unreadMessages: unreadMessages?.count || 0,
      openDisputes: openDisputes?.count || 0,
    };
  }),

  // ─── Providers Management ───
  listProviders: publicQuery
    .input(
      z
        .object({
          status: z
            .enum(["pending", "approved", "rejected"])
            .optional(),
          search: z.string().optional(),
        })
        .optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      const conditions = [];

      if (input?.status) {
        conditions.push(eq(providers.status, input.status));
      }

      let query = db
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
          idType: providers.idType,
          idNumber: providers.idNumber,
          createdAt: providers.createdAt,
          serviceName: serviceCategories.name,
        })
        .from(providers)
        .leftJoin(
          serviceCategories,
          eq(providers.serviceCategoryId, serviceCategories.id)
        );

      if (conditions.length > 0) {
        query = query.where(and(...conditions)) as typeof query;
      }

      const result = await query.orderBy(desc(providers.createdAt));

      if (input?.search) {
        return result.filter(
          (p) =>
            p.name?.toLowerCase().includes(input.search!.toLowerCase()) ||
            p.email?.toLowerCase().includes(input.search!.toLowerCase()) ||
            p.phone?.includes(input.search!)
        );
      }

      return result;
    }),

  updateProviderStatus: publicQuery
    .input(
      z.object({
        id: z.number(),
        status: z.enum(["pending", "approved", "rejected"]),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(providers)
        .set({ status: input.status })
        .where(eq(providers.id, input.id));
      return { success: true };
    }),

  // ─── Bookings Management ───
  listBookings: publicQuery
    .input(
      z
        .object({
          status: z
            .enum(["pending", "confirmed", "in_progress", "completed", "cancelled"])
            .optional(),
        })
        .optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      const conditions = [];

      if (input?.status) {
        conditions.push(eq(bookings.status, input.status));
      }

      let query = db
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
        );

      if (conditions.length > 0) {
        query = query.where(and(...conditions)) as typeof query;
      }

      return query.orderBy(desc(bookings.createdAt));
    }),

  // ─── Users Management ───
  listUsers: publicQuery.query(async () => {
    const db = getDb();
    const oauthUsers = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        phone: users.phone,
        state: users.state,
        city: users.city,
        role: users.role,
        createdAt: users.createdAt,
        source: sql<string>`'oauth'`,
      })
      .from(users)
      .orderBy(desc(users.createdAt));

    const localUsersList = await db
      .select({
        id: localUsers.id,
        name: localUsers.name,
        email: localUsers.email,
        phone: localUsers.phone,
        state: localUsers.state,
        city: localUsers.city,
        role: localUsers.role,
        createdAt: localUsers.createdAt,
        source: sql<string>`'local'`,
      })
      .from(localUsers)
      .orderBy(desc(localUsers.createdAt));

    return [...oauthUsers, ...localUsersList].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }),

  // ─── Messages ───
  listMessages: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(messages)
      .orderBy(desc(messages.createdAt))
      .limit(100);
  }),

  // ─── Reviews ───
  listReviews: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select({
        id: reviews.id,
        rating: reviews.rating,
        comment: reviews.comment,
        createdAt: reviews.createdAt,
        providerName: providers.name,
      })
      .from(reviews)
      .leftJoin(providers, eq(reviews.providerId, providers.id))
      .orderBy(desc(reviews.createdAt));
  }),

  // ─── Contact Submissions ───
  listContacts: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(contactSubmissions)
      .orderBy(desc(contactSubmissions.createdAt));
  }),

  markContactRead: publicQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(contactSubmissions)
        .set({ isRead: true })
        .where(eq(contactSubmissions.id, input.id));
      return { success: true };
    }),

  // ─── Disputes ───
  listDisputes: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(disputes)
      .orderBy(desc(disputes.createdAt));
  }),

  updateDisputeStatus: publicQuery
    .input(
      z.object({
        id: z.number(),
        status: z.enum(["open", "resolved", "closed"]),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(disputes)
        .set({
          status: input.status,
          resolvedAt: input.status !== "open" ? new Date() : null,
        })
        .where(eq(disputes.id, input.id));
      return { success: true };
    }),

  // ─── Revenue Data ───
  getRevenueData: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select({
        month: sql<string>`DATE_FORMAT(${payments.createdAt}, '%Y-%m')`,
        total: sql<string>`SUM(${payments.amount})`,
        count: sql<string>`COUNT(*)`,
      })
      .from(payments)
      .where(eq(payments.status, "success"))
      .groupBy(sql`DATE_FORMAT(${payments.createdAt}, '%Y-%m')`)
      .orderBy(desc(sql`DATE_FORMAT(${payments.createdAt}, '%Y-%m')`))
      .limit(12);
  }),
});
