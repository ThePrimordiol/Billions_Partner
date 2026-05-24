import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { messages, bookings } from "@db/schema";
import { eq, and, desc, asc } from "drizzle-orm";

export const messageRouter = createRouter({
  send: publicQuery
    .input(
      z.object({
        bookingId: z.number(),
        senderId: z.number().optional(),
        localSenderId: z.number().optional(),
        senderType: z.enum(["customer", "provider", "admin"]),
        content: z.string().min(1),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(messages).values({
        bookingId: input.bookingId,
        senderId: input.senderId,
        localSenderId: input.localSenderId,
        senderType: input.senderType,
        content: input.content,
        isRead: false,
      });
      return { success: true, id: Number(result[0].insertId) };
    }),

  getByBooking: publicQuery
    .input(z.object({ bookingId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select()
        .from(messages)
        .where(eq(messages.bookingId, input.bookingId))
        .orderBy(asc(messages.createdAt));
    }),

  getConversations: publicQuery
    .input(
      z.object({
        userId: z.number().optional(),
        localUserId: z.number().optional(),
        senderType: z.enum(["customer", "provider"]),
      })
    )
    .query(async ({ input }) => {
      const db = getDb();

      // Get all bookings for this user
      let userBookings;
      if (input.senderType === "customer" && input.userId) {
        userBookings = await db
          .select()
          .from(bookings)
          .where(eq(bookings.customerId, input.userId));
      } else if (input.senderType === "customer" && input.localUserId) {
        userBookings = await db
          .select()
          .from(bookings)
          .where(eq(bookings.localCustomerId, input.localUserId));
      } else if (input.senderType === "provider") {
        userBookings = await db
          .select()
          .from(bookings)
          .where(eq(bookings.providerId, input.userId!));
      }

      if (!userBookings || userBookings.length === 0) return [];

      const bookingIds = userBookings.map((b) => b.id);
      const allMessages = await db
        .select()
        .from(messages)
        .where(
          // Use a simple approach: get recent messages
          and(
            messages.bookingId,
            // We'll filter in JS
          )
        )
        .orderBy(desc(messages.createdAt));

      // Filter messages for user's bookings
      const filteredMessages = allMessages.filter((m) =>
        bookingIds.includes(m.bookingId)
      );

      // Group by bookingId
      const grouped = new Map();
      for (const msg of filteredMessages) {
        if (!grouped.has(msg.bookingId)) {
          grouped.set(msg.bookingId, msg);
        }
      }

      return Array.from(grouped.values());
    }),

  markAsRead: publicQuery
    .input(z.object({ bookingId: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(messages)
        .set({ isRead: true })
        .where(eq(messages.bookingId, input.bookingId));
      return { success: true };
    }),

  getUnreadCount: publicQuery
    .input(
      z.object({
        bookingId: z.number(),
        senderType: z.enum(["customer", "provider", "admin"]),
      })
    )
    .query(async ({ input }) => {
      const db = getDb();
      const result = await db
        .select()
        .from(messages)
        .where(
          and(
            eq(messages.bookingId, input.bookingId),
            eq(messages.isRead, false),
            // Messages NOT sent by the current user type
          )
        );
      // Filter to exclude sender's own messages
      const unread = result.filter((m) => m.senderType !== input.senderType);
      return unread.length;
    }),
});
