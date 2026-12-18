import { sql } from "drizzle-orm";
import { check, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

/**
 * The foreign key to Supabase-managed auth.users, RLS policies, and grants
 * remain in the reviewed SQL migrations. Drizzle manages this public table's
 * application-owned columns and check constraint.
 */
export const profiles = pgTable(
  "profiles",
  {
    userId: uuid("user_id").primaryKey(),
    displayName: text("display_name").notNull().default(""),
    createdAt: timestamp("created_at", {
      withTimezone: true,
      mode: "string",
    })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    check(
      "profiles_display_name_length",
      sql`char_length(${table.displayName}) <= 80`,
    ),
  ],
);
