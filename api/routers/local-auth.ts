import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { localUsers } from "@db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.LOCAL_AUTH_SECRET || "billions-partner-secret-key-2024";

export const localAuthRouter = createRouter({
  register: publicQuery
    .input(
      z.object({
        name: z.string().min(2).max(255),
        email: z.string().email(),
        password: z.string().min(6),
        phone: z.string().optional(),
        state: z.string().optional(),
        city: z.string().optional(),
        address: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const existing = await db
        .select()
        .from(localUsers)
        .where(eq(localUsers.email, input.email))
        .limit(1);

      if (existing.length > 0) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Email already registered",
        });
      }

      const hashedPassword = await bcrypt.hash(input.password, 10);
      await db.insert(localUsers).values({
        ...input,
        password: hashedPassword,
      });

      const user = await db
        .select()
        .from(localUsers)
        .where(eq(localUsers.email, input.email))
        .limit(1);

      const token = jwt.sign(
        { id: user[0].id, email: user[0].email, role: user[0].role },
        JWT_SECRET,
        { expiresIn: "30d" }
      );

      return {
        token,
        user: {
          id: user[0].id,
          name: user[0].name,
          email: user[0].email,
          role: user[0].role,
          phone: user[0].phone,
          state: user[0].state,
          city: user[0].city,
        },
      };
    }),

  login: publicQuery
    .input(
      z.object({
        email: z.string().email(),
        password: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const users = await db
        .select()
        .from(localUsers)
        .where(eq(localUsers.email, input.email))
        .limit(1);

      if (users.length === 0) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Invalid email or password",
        });
      }

      const user = users[0];
      const valid = await bcrypt.compare(input.password, user.password);

      if (!valid) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Invalid email or password",
        });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: "30d" }
      );

      return {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          state: user.state,
          city: user.city,
        },
      };
    }),

  me: publicQuery.query(async ({ ctx }) => {
    const req = ctx.req;
    const authHeader = req.headers.get("x-local-auth-token");

    if (!authHeader) {
      return null;
    }

    try {
      const decoded = jwt.verify(authHeader, JWT_SECRET) as {
        id: number;
        email: string;
        role: string;
      };

      const db = getDb();
      const users = await db
        .select()
        .from(localUsers)
        .where(eq(localUsers.id, decoded.id))
        .limit(1);

      if (users.length === 0) return null;

      const user = users[0];
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        state: user.state,
        city: user.city,
        address: user.address,
      };
    } catch {
      return null;
    }
  }),
});
