import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { payments, bookings } from "@db/schema";
import { eq } from "drizzle-orm";

const PAYSTACK_PUBLIC_KEY = "pk_live_960c601870ea48b34c4e1be042f35657c02959d8";

export const paymentRouter = createRouter({
  initialize: publicQuery
    .input(
      z.object({
        bookingId: z.number(),
        email: z.string().email(),
        amount: z.number(), // in kobo (Naira * 100)
      })
    )
    .mutation(async ({ input }) => {
      try {
        const reference = `BP_${Date.now()}_${input.bookingId}`;

        // Store payment record
        const db = getDb();
        await db.insert(payments).values({
          bookingId: input.bookingId,
          reference,
          amount: (input.amount / 100).toFixed(2),
          status: "pending",
          paymentMethod: "paystack",
        });

        return {
          success: true,
          reference,
          publicKey: PAYSTACK_PUBLIC_KEY,
          email: input.email,
          amount: input.amount,
        };
      } catch (error) {
        throw new Error(
          `Payment initialization failed: ${(error as Error).message}`
        );
      }
    }),

  verify: publicQuery
    .input(z.object({ reference: z.string() }))
    .mutation(async ({ input }) => {
      try {
        const db = getDb();

        // In production, verify with Paystack API
        // For now, update payment status
        await db
          .update(payments)
          .set({ status: "success" })
          .where(eq(payments.reference, input.reference));

        // Update booking payment status
        const payment = await db
          .select()
          .from(payments)
          .where(eq(payments.reference, input.reference))
          .limit(1);

        if (payment.length > 0) {
          await db
            .update(bookings)
            .set({
              paymentStatus: "paid",
              paymentReference: input.reference,
            })
            .where(eq(bookings.id, payment[0].bookingId));
        }

        return { success: true, status: "success" };
      } catch (error) {
        throw new Error(`Payment verification failed: ${(error as Error).message}`);
      }
    }),

  getPublicKey: publicQuery.query(() => {
    return { publicKey: PAYSTACK_PUBLIC_KEY };
  }),

  getPaymentHistory: publicQuery
    .input(z.object({ bookingId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select()
        .from(payments)
        .where(eq(payments.bookingId, input.bookingId))
        .orderBy(payments.createdAt);
    }),
});
