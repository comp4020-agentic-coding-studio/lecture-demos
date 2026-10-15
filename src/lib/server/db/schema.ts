import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { user } from "./auth.schema";

export const room = sqliteTable("room", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const card = sqliteTable("card", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  roomId: integer("room_id")
    .notNull()
    .references(() => room.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => user.id),
  text: text("text").notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// One row per thing done to a card, with the text as it stood then, so the
// front page's feed still reads after a card is edited again or deleted.
export const change = sqliteTable("change", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  kind: text("kind", { enum: ["created", "edited", "deleted"] }).notNull(),
  roomId: integer("room_id")
    .notNull()
    .references(() => room.id, { onDelete: "cascade" }),
  cardId: integer("card_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id),
  text: text("text").notNull(),
  at: integer("at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export * from "./auth.schema";
