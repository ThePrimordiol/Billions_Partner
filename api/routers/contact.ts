import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { contactSubmissions, disputes } from "@db/schema";

export const contactRouter = createRouter({
  submit: publicQuery
    .input(
      z.object({
        name: z.string().min(2),
        email: z.string().email(),
        phone: z.string().optional(),
        subject: z.string().min(3),
        message: z.string().min(10),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.insert(contactSubmissions).values(input);
      return { success: true };
    }),

  submitDispute: publicQuery
    .input(
      z.object({
        bookingId: z.number(),
        customerId: z.number().optional(),
        localCustomerId: z.number().optional(),
        subject: z.string().min(3),
        description: z.string().min(10),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.insert(disputes).values({
        bookingId: input.bookingId,
        customerId: input.customerId,
        localCustomerId: input.localCustomerId,
        subject: input.subject,
        description: input.description,
        status: "open",
      });
      return { success: true };
    }),
});
