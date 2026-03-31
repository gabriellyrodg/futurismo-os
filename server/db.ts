import { eq, desc, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, quizQuestions, quizAttempts, educationalModules, userProgress, certificates, ownerNotifications, chatMessages } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserByEmail(email: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Gamification helpers
export async function updateUserScore(userId: number, pointsToAdd: number) {
  const db = await getDb();
  if (!db) return;

  const user = await getUserById(userId);
  if (!user) return;

  const newScore = user.score + pointsToAdd;
  const newLevel = Math.floor(newScore / 100) + 1; // Level up every 100 points

  await db.update(users).set({
    score: newScore,
    level: newLevel,
  }).where(eq(users.id, userId));
}

export async function updateUserEnergy(userId: number, energyChange: number) {
  const db = await getDb();
  if (!db) return;

  const user = await getUserById(userId);
  if (!user) return;

  const newEnergy = Math.max(0, Math.min(user.maxEnergy, user.energy + energyChange));

  await db.update(users).set({
    energy: newEnergy,
  }).where(eq(users.id, userId));
}

// Quiz helpers
export async function getQuizQuestions(category?: string, limit: number = 10) {
  const db = await getDb();
  if (!db) return [];

  if (category) {
    const result = await db.select().from(quizQuestions)
      .where(eq(quizQuestions.category, category))
      .limit(limit);
    return result;
  }

  const result = await db.select().from(quizQuestions).limit(limit);
  return result;
}

export async function getQuizQuestionById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(quizQuestions).where(eq(quizQuestions.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function recordQuizAttempt(userId: number, questionId: number, selectedOptionIndex: number, isCorrect: boolean, pointsEarned: number, energyUsed: number) {
  const db = await getDb();
  if (!db) return;

  await db.insert(quizAttempts).values({
    userId,
    questionId,
    selectedOptionIndex,
    isCorrect: isCorrect ? 1 : 0,
    pointsEarned,
    energyUsed,
  });

  // Update user score and energy
  if (isCorrect) {
    await updateUserScore(userId, pointsEarned);
  }
  await updateUserEnergy(userId, -energyUsed);
}

// Educational content helpers
export async function getEducationalModules(category?: string) {
  const db = await getDb();
  if (!db) return [];

  if (category) {
    const result = await db.select().from(educationalModules)
      .where(eq(educationalModules.category, category))
      .orderBy(educationalModules.order);
    return result;
  }

  const result = await db.select().from(educationalModules)
    .orderBy(educationalModules.order);
  return result;
}

export async function getEducationalModuleById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(educationalModules).where(eq(educationalModules.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function markModuleAsCompleted(userId: number, moduleId: number) {
  const db = await getDb();
  if (!db) return;

  // Check if already completed
  const existing = await db.select().from(userProgress)
    .where(and(eq(userProgress.userId, userId), eq(userProgress.moduleId, moduleId)))
    .limit(1);

  if (existing.length === 0) {
    await db.insert(userProgress).values({
      userId,
      moduleId,
      completed: 1,
      completedAt: new Date(),
    });

    // Update user's completedModules array
    const user = await getUserById(userId);
    if (user) {
      const completed = Array.isArray(user.completedModules) ? user.completedModules : [];
      if (!completed.includes(moduleId)) {
        completed.push(moduleId);
        await db.update(users).set({
          completedModules: JSON.stringify(completed),
        }).where(eq(users.id, userId));
      }
    }
  }
}

export async function getUserProgress(userId: number) {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select().from(userProgress).where(eq(userProgress.userId, userId));
  return result;
}

// Ranking helpers
export async function getTopPlayers(limit: number = 10) {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select({
    id: users.id,
    name: users.name,
    score: users.score,
    level: users.level,
  }).from(users)
    .orderBy(desc(users.score))
    .limit(limit);

  return result;
}

export async function getUserRankPosition(userId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const user = await getUserById(userId);
  if (!user) return undefined;

  // Count how many users have higher score
  const result = await db.select().from(users)
    .where(desc(users.score));

  const position = result.findIndex(u => u.id === userId) + 1;
  return position;
}

// Certificate helpers
export async function createCertificate(userId: number, certificateUrl: string, imageUrl: string) {
  const db = await getDb();
  if (!db) return;

  await db.insert(certificates).values({
    userId,
    certificateUrl,
    imageUrl,
  });

  // Mark certificate as generated in users table
  await db.update(users).set({
    certificateGenerated: 1,
    certificateUrl,
  }).where(eq(users.id, userId));
}

export async function getCertificateByUserId(userId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(certificates)
    .where(eq(certificates.userId, userId))
    .orderBy(desc(certificates.generatedAt))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Owner notifications helpers
export async function createOwnerNotification(userId: number, notificationType: string, title: string, content: string) {
  const db = await getDb();
  if (!db) return;

  await db.insert(ownerNotifications).values({
    userId,
    notificationType,
    title,
    content,
    sent: 0,
  });
}

export async function getPendingOwnerNotifications() {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select().from(ownerNotifications)
    .where(eq(ownerNotifications.sent, 0))
    .orderBy(ownerNotifications.createdAt);

  return result;
}

export async function markNotificationAsSent(notificationId: number) {
  const db = await getDb();
  if (!db) return;

  await db.update(ownerNotifications).set({
    sent: 1,
    sentAt: new Date(),
  }).where(eq(ownerNotifications.id, notificationId));
}

// Chat helpers
export async function saveChatMessage(userId: number, role: 'user' | 'assistant', content: string) {
  const db = await getDb();
  if (!db) return;

  await db.insert(chatMessages).values({
    userId,
    role,
    content,
  });
}

export async function getChatHistory(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select().from(chatMessages)
    .where(eq(chatMessages.userId, userId))
    .orderBy(chatMessages.createdAt)
    .limit(limit);

  return result;
}
