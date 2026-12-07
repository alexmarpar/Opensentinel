
import {
  pgTable,
  uuid,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

import { users } from "./users";

export const authAccounts = pgTable("auth_accounts", {
  id: uuid("id").defaultRandom().primaryKey(),

  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),

  provider: text("provider").notNull(),

  providerAccountId: text("provider_account_id").notNull(),

  passwordHash: text("password_hash"),

  createdAt: timestamp("created_at", {
    withTimezone: true,
  }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex("provider_account_unique").on(
    table.provider,
    table.providerAccountId
  ),
]);