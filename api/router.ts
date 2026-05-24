import { authRouter } from "./auth-router";
import { createRouter, publicQuery } from "./middleware";
import { localAuthRouter } from "./routers/local-auth";
import { serviceRouter } from "./routers/service";
import { providerRouter } from "./routers/provider";
import { bookingRouter } from "./routers/booking";
import { messageRouter } from "./routers/message";
import { paymentRouter } from "./routers/payment";
import { adminRouter } from "./routers/admin";
import { contactRouter } from "./routers/contact";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  localAuth: localAuthRouter,
  service: serviceRouter,
  provider: providerRouter,
  booking: bookingRouter,
  message: messageRouter,
  payment: paymentRouter,
  admin: adminRouter,
  contact: contactRouter,
});

export type AppRouter = typeof appRouter;
