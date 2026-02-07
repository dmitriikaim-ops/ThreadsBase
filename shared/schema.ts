import { pgTable, text, serial, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const specialists = pgTable("specialists", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  threadsUsername: text("threads_username").notNull(),
  industry: text("industry").notNull(),
  city: text("city").notNull(),
  isRemote: boolean("is_remote").default(false).notNull(),
  bio: text("bio").notNull(),
  photoUrl: text("photo_url"),
  portfolioUrl: text("portfolio_url"),
});

export const insertSpecialistSchema = createInsertSchema(specialists).pick({
  name: true,
  threadsUsername: true,
  industry: true,
  city: true,
  isRemote: true,
  bio: true,
  photoUrl: true,
  portfolioUrl: true,
});

export type Specialist = typeof specialists.$inferSelect;
export type InsertSpecialist = z.infer<typeof insertSpecialistSchema>;
