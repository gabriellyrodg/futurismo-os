import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, json } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extended with gamification fields for Futurismo OS.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  
  // Gamification fields
  score: int("score").default(0).notNull(),
  level: int("level").default(1).notNull(),
  energy: int("energy").default(100).notNull(),
  maxEnergy: int("maxEnergy").default(100).notNull(),
  completedModules: json("completedModules").default([]).notNull(), // Array of module IDs
  certificateGenerated: int("certificateGenerated").default(0).notNull(), // 0 = false, 1 = true
  certificateUrl: text("certificateUrl"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Quiz questions table with futurismo-specific content
 */
export const quizQuestions = mysqlTable("quiz_questions", {
  id: int("id").autoincrement().primaryKey(),
  question: text("question").notNull(),
  options: json("options").notNull(), // Array of option strings
  correctOptionIndex: int("correctOptionIndex").notNull(),
  explanation: text("explanation"),
  difficulty: mysqlEnum("difficulty", ["easy", "medium", "hard"]).default("medium").notNull(),
  category: varchar("category", { length: 64 }).notNull(), // e.g., "history", "artists", "works"
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type QuizQuestion = typeof quizQuestions.$inferSelect;
export type InsertQuizQuestion = typeof quizQuestions.$inferInsert;

/**
 * User quiz attempts tracking
 */
export const quizAttempts = mysqlTable("quiz_attempts", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  questionId: int("questionId").notNull(),
  selectedOptionIndex: int("selectedOptionIndex").notNull(),
  isCorrect: int("isCorrect").notNull(), // 0 = false, 1 = true
  pointsEarned: int("pointsEarned").default(0).notNull(),
  energyUsed: int("energyUsed").default(10).notNull(),
  attemptedAt: timestamp("attemptedAt").defaultNow().notNull(),
});

export type QuizAttempt = typeof quizAttempts.$inferSelect;
export type InsertQuizAttempt = typeof quizAttempts.$inferInsert;

/**
 * Educational content modules
 */
export const educationalModules = mysqlTable("educational_modules", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  category: varchar("category", { length: 64 }).notNull(), // e.g., "history", "marinetti", "boccioni", "balla", "works"
  content: text("content").notNull(), // HTML or markdown content
  imageUrl: text("imageUrl"),
  order: int("order").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type EducationalModule = typeof educationalModules.$inferSelect;
export type InsertEducationalModule = typeof educationalModules.$inferInsert;

/**
 * User progress tracking for educational modules
 */
export const userProgress = mysqlTable("user_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  moduleId: int("moduleId").notNull(),
  completed: int("completed").default(0).notNull(), // 0 = false, 1 = true
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = typeof userProgress.$inferInsert;

/**
 * User certificates table
 */
export const certificates = mysqlTable("certificates", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  certificateUrl: text("certificateUrl").notNull(),
  imageUrl: text("imageUrl").notNull(), // Unique generated image for certificate
  generatedAt: timestamp("generatedAt").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Certificate = typeof certificates.$inferSelect;
export type InsertCertificate = typeof certificates.$inferInsert;

/**
 * Owner notifications log
 */
export const ownerNotifications = mysqlTable("owner_notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  notificationType: varchar("notificationType", { length: 64 }).notNull(), // "top10", "maxLevel", "recordScore"
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  sent: int("sent").default(0).notNull(), // 0 = false, 1 = true
  sentAt: timestamp("sentAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type OwnerNotification = typeof ownerNotifications.$inferSelect;
export type InsertOwnerNotification = typeof ownerNotifications.$inferInsert;

/**
 * Chat messages for chatbot interaction
 */
export const chatMessages = mysqlTable("chat_messages", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  role: mysqlEnum("role", ["user", "assistant"]).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = typeof chatMessages.$inferInsert;
