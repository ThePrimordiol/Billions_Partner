import { relations } from "drizzle-orm";
import {
  users,
  localUsers,
  providers,
  bookings,
  messages,
  reviews,
  payments,
  serviceCategories,
} from "./schema";

export const usersRelations = relations(users, ({ many }) => ({
  bookings: many(bookings),
}));

export const localUsersRelations = relations(localUsers, ({ many }) => ({
  bookings: many(bookings),
}));

export const serviceCategoriesRelations = relations(
  serviceCategories,
  ({ many }) => ({
    providers: many(providers),
    bookings: many(bookings),
  })
);

export const providersRelations = relations(providers, ({ one, many }) => ({
  serviceCategory: one(serviceCategories, {
    fields: [providers.serviceCategoryId],
    references: [serviceCategories.id],
  }),
  bookings: many(bookings),
  reviews: many(reviews),
}));

export const bookingsRelations = relations(bookings, ({ one, many }) => ({
  provider: one(providers, {
    fields: [bookings.providerId],
    references: [providers.id],
  }),
  serviceCategory: one(serviceCategories, {
    fields: [bookings.serviceCategoryId],
    references: [serviceCategories.id],
  }),
  messages: many(messages),
  review: one(reviews, {
    fields: [bookings.id],
    references: [reviews.bookingId],
  }),
  payment: one(payments, {
    fields: [bookings.id],
    references: [payments.bookingId],
  }),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  booking: one(bookings, {
    fields: [messages.bookingId],
    references: [bookings.id],
  }),
}));

export const reviewsRelations = relations(reviews, ({ one }) => ({
  provider: one(providers, {
    fields: [reviews.providerId],
    references: [providers.id],
  }),
  booking: one(bookings, {
    fields: [reviews.bookingId],
    references: [bookings.id],
  }),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  booking: one(bookings, {
    fields: [payments.bookingId],
    references: [bookings.id],
  }),
}));
