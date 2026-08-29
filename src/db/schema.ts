import {
  pgTable,
  pgEnum,
  uuid,
  text,
  integer,
  timestamp,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

/**
 * Roles inside an organization. This is the backbone of RBAC (role-based
 * access control) — every check in your API answers "does this user's
 * membership role allow this action in THIS org?"
 */
export const roleEnum = pgEnum("role", ["owner", "admin", "member"]);

/** A person who can log in. Populated by Auth.js in Phase 1. */
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name"),
  image: text("image"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/** A tenant. All customer data hangs off an organization — this is what makes
 *  the app "multi-tenant". Every query MUST be scoped by organizationId. */
export const organizations = pgTable("organizations", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/** Join table: which user belongs to which org, and with what role.
 *  A user can be in many orgs; an org has many users. */
export const memberships = pgTable(
  "memberships",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    role: roleEnum("role").notNull().default("member"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({
    // one membership per (user, org)
    userOrgUnique: uniqueIndex("memberships_user_org_unique").on(
      t.userId,
      t.organizationId
    ),
    orgIdx: index("memberships_org_idx").on(t.organizationId),
  })
);

/** Help-center source content. In Phase 3 you'll add an `embedding` column
 *  (pgvector) and chunk these for RAG. Kept simple for the first migration. */
export const documents = pgTable(
  "documents",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    content: text("content").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({
    orgIdx: index("documents_org_idx").on(t.organizationId),
  })
);

export const ticketStatusEnum = pgEnum("ticket_status", [
  "open",
  "pending",
  "closed",
]);

/** An incoming customer question. */
export const tickets = pgTable(
  "tickets",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    subject: text("subject").notNull(),
    customerEmail: text("customer_email").notNull(),
    status: ticketStatusEnum("status").notNull().default("open"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({
    orgStatusIdx: index("tickets_org_status_idx").on(
      t.organizationId,
      t.status
    ),
  })
);

export const messageRoleEnum = pgEnum("message_role", [
  "customer",
  "agent",
  "ai",
]);

/** A message within a ticket thread. `ai` messages are the AI-drafted answers. */
export const messages = pgTable(
  "messages",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    ticketId: uuid("ticket_id")
      .notNull()
      .references(() => tickets.id, { onDelete: "cascade" }),
    role: messageRoleEnum("role").notNull(),
    body: text("body").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({
    ticketIdx: index("messages_ticket_idx").on(t.ticketId),
  })
);

/* ---- Relations (let Drizzle do typed joins: db.query.tickets.findMany({ with: { messages: true } })) ---- */

export const usersRelations = relations(users, ({ many }) => ({
  memberships: many(memberships),
}));

export const organizationsRelations = relations(organizations, ({ many }) => ({
  memberships: many(memberships),
  documents: many(documents),
  tickets: many(tickets),
}));

export const membershipsRelations = relations(memberships, ({ one }) => ({
  user: one(users, {
    fields: [memberships.userId],
    references: [users.id],
  }),
  organization: one(organizations, {
    fields: [memberships.organizationId],
    references: [organizations.id],
  }),
}));

export const ticketsRelations = relations(tickets, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [tickets.organizationId],
    references: [organizations.id],
  }),
  messages: many(messages),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  ticket: one(tickets, {
    fields: [messages.ticketId],
    references: [tickets.id],
  }),
}));
