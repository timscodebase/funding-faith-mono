import {
  pgTable,
  text,
  timestamp,
  integer,
  boolean,
  uuid,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// --- ENUMS ---
// Use native Postgres enums for data integrity
export const userRoleEnum = pgEnum("user_role", [
  "super_admin",
  "donor",
  "volunteer",
  "org_admin",
]);
export const expenseStatusEnum = pgEnum("expense_status", [
  "draft",
  "submitted",
  "approved",
  "rejected",
  "funded",
  "paid_out",
]);
export const expenseCategoryEnum = pgEnum("expense_category", [
  "gas_logistics",
  "vehicle_maint",
  "supplies",
  "storage",
  "other",
]);

// --- TABLES ---

// 1. USERS
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  fullName: text("full_name").notNull(),
  avatarUrl: text("avatar_url"),

  // Gamification & Trust
  isVerified: boolean("is_verified").default(false),
  lifetimeDonatedCents: integer("lifetime_donated_cents").default(0),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// 2. ORGANIZATIONS (Food Banks)
export const organizations = pgTable("organizations", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").unique().notNull(), // for fundingfaith.com/org/st-marys
  ein: text("ein").unique(), // Tax ID

  isVerifiedNonprofit: boolean("is_verified_nonprofit").default(false),
  stripeConnectId: text("stripe_connect_id"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// 3. ORG MEMBERS (Linking Users to Orgs)
export const orgMembers = pgTable("org_members", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id)
    .notNull(),
  orgId: uuid("org_id")
    .references(() => organizations.id)
    .notNull(),

  role: userRoleEnum("role").default("volunteer"),
  isActive: boolean("is_active").default(true),

  joinedAt: timestamp("joined_at").defaultNow().notNull(),
});

// 4. EXPENSES (The Core "Ask")
export const expenses = pgTable("expenses", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id)
    .notNull(), // The Volunteer
  orgId: uuid("org_id")
    .references(() => organizations.id)
    .notNull(), // The Approving Org

  title: text("title").notNull(),
  description: text("description"),
  amountCents: integer("amount_cents").notNull(), // $10.00 = 1000
  category: expenseCategoryEnum("category").notNull(),

  // Evidence / Compliance
  receiptImageUrl: text("receipt_image_url").notNull(),
  odometerStartImageUrl: text("odometer_start_image_url"),
  odometerEndImageUrl: text("odometer_end_image_url"),

  status: expenseStatusEnum("status").default("draft"),
  rejectionReason: text("rejection_reason"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  approvedAt: timestamp("approved_at"),
});

// --- RELATIONS ---
export const usersRelations = relations(users, ({ many }) => ({
  orgMemberships: many(orgMembers),
  expenses: many(expenses),
}));

export const orgRelations = relations(organizations, ({ many }) => ({
  members: many(orgMembers),
  expenses: many(expenses),
}));

export const expensesRelations = relations(expenses, ({ one }) => ({
  user: one(users, {
    fields: [expenses.userId],
    references: [users.id],
  }),
  org: one(organizations, {
    fields: [expenses.orgId],
    references: [organizations.id],
  }),
}));
