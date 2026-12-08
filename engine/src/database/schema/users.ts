import {
  pgTable,
  uuid,
  text,
  timestamp,
  boolean,
  uniqueIndex,
} from "drizzle-orm/pg-core";

import { sql } from "drizzle-orm";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),

  user: text("user").notNull().unique(),

  //email: text("email").notNull(),

  /*emailVerified: boolean("email_verified")
    .default(false)
    .notNull(),

    */
  avatarUrl: text("avatar_url"),

  createdAt: timestamp("created_at", {
    withTimezone: true,
  }).defaultNow().notNull(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true,
  }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex("users_user_unique")
    .on(sql`lower(${table.user})`),
]);