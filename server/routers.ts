import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { notifyOwner } from "./_core/notification";
import { invokeLLM } from "./_core/llm";
import { users } from "../drizzle/schema";
import { eq } from "drizzle-orm";
import { sdk } from "./_core/sdk";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
    simpleLogin: publicProcedure
      .input(z.object({ email: z.string().email(), name: z.string() }))
      .mutation(async ({ input, ctx }) => {
        const dbInstance = await db.getDb();
        if (!dbInstance) throw new Error("Database not available");
        
        // Check if user exists by email
        let userResult = await db.getUserByEmail(input.email);
        
        if (!userResult) {
          // Create new user
          const openId = `simple-${input.email}-${Date.now()}`;
          await dbInstance.insert(users).values({
            email: input.email,
            name: input.name,
            openId: openId,
            loginMethod: 'simple',
            role: 'user',
            score: 0,
            level: 1,
            energy: 100,
            maxEnergy: 100,
            completedModules: JSON.stringify([]),
            certificateGenerated: 0,
          });
          userResult = await db.getUserByEmail(input.email);
        } else {
          // Update existing user's name if different
          if (userResult.name !== input.name) {
            await dbInstance.update(users).set({ name: input.name }).where(eq(users.email, input.email));
            userResult = await db.getUserByEmail(input.email);
          }
        }
        
        if (!userResult) {
          throw new Error("Failed to create or retrieve user");
        }
        
        // Create session token and set cookie
        const sessionToken = await sdk.createSessionToken(userResult.openId, { name: input.name });
        const cookieOptions = getSessionCookieOptions(ctx.req);
        
        ctx.res.setHeader(
          'Set-Cookie',
          `${COOKIE_NAME}=${sessionToken}; Path=/; ${cookieOptions.secure ? 'Secure; ' : ''}${cookieOptions.httpOnly ? 'HttpOnly; ' : ''}SameSite=${cookieOptions.sameSite}; Max-Age=31536000`
        );
        
        return userResult;
      }),
  }),

  // Gamification & User Progress
  user: router({
    getProfile: protectedProcedure.query(async ({ ctx }) => {
      const user = await db.getUserById(ctx.user.id);
      return user;
    }),

    updateEnergy: protectedProcedure
      .input(z.object({ energyChange: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.updateUserEnergy(ctx.user.id, input.energyChange);
        const updated = await db.getUserById(ctx.user.id);
        return updated;
      }),

    updateProfile: protectedProcedure
      .input(z.object({ name: z.string().optional() }))
      .mutation(async ({ ctx, input }) => {
        if (input.name) {
          // Update user name in database
          const dbInstance = await db.getDb();
          if (dbInstance) {
            await dbInstance.update(users).set({ name: input.name }).where(eq(users.id, ctx.user.id));
          }
        }
        const updated = await db.getUserById(ctx.user.id);
        return updated;
      }),

    uploadProfilePicture: protectedProcedure
      .input(z.object({ url: z.string() }))
      .mutation(async ({ ctx, input }) => {
        // Profile picture URL stored in memory for this session
        return { url: input.url };
      }),
  }),

  // Game System
  game: router({
    submitScore: protectedProcedure
      .input(z.object({ score: z.number(), duration: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.updateUserScore(ctx.user.id, input.score);
        const updated = await db.getUserById(ctx.user.id);
        return updated;
      }),
  }),
  // Quiz System
  quiz: router({
    getQuestions: publicProcedure
      .input(z.object({ category: z.string().optional(), limit: z.number().default(10) }))
      .query(async ({ input }) => {
        const questions = await db.getQuizQuestions(input.category, input.limit);
        // Remove correct answer from client
        return questions.map(q => ({
          ...q,
          correctOptionIndex: undefined,
        }));
      }),

    getQuestion: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const question = await db.getQuizQuestionById(input.id);
        if (!question) return null;
        // Remove correct answer from client
        return {
          ...question,
          correctOptionIndex: undefined,
        };
      }),

    submitAnswer: protectedProcedure
      .input(z.object({
        questionId: z.number(),
        selectedOptionIndex: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        const question = await db.getQuizQuestionById(input.questionId);
        if (!question) throw new Error("Question not found");

        const isCorrect = question.correctOptionIndex === input.selectedOptionIndex;
        const points = isCorrect ? 25 : 0;

        if (isCorrect) {
          await db.updateUserScore(ctx.user.id, points);
        }

        return {
          isCorrect,
          correctOptionIndex: question.correctOptionIndex,
          points,
        };
      }),
  }),

  // Educational Content
  education: router({
    getModules: publicProcedure.query(async () => {
      const modules = await db.getEducationalModules();
      return modules;
    }),

    getModuleById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const module = await db.getEducationalModuleById(input.id);
        return module;
      }),

    markModuleComplete: protectedProcedure
      .input(z.object({ moduleId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.markModuleAsCompleted(ctx.user.id, input.moduleId);
        const progress = await db.getUserProgress(ctx.user.id);
        
        if (progress && progress.length >= 5) {
          await notifyOwner({
            title: "🎓 Usuário Completou Todos os Módulos",
            content: `${ctx.user.name} completou todos os 5 módulos educacionais!`,
          });
        }

        return { success: true };
      }),
  }),

  // Ranking System
  ranking: router({
    getTopPlayers: publicProcedure
      .input(z.object({ limit: z.number().default(10) }))
      .query(async ({ input }) => {
        const players = await db.getTopPlayers(input.limit);
        return players;
      }),

    getUserRank: protectedProcedure.query(async ({ ctx }) => {
      const rank = await db.getUserRankPosition(ctx.user.id);
      return rank;
    }),
  }),

  // Chatbot
  chatbot: router({
    chat: protectedProcedure
      .input(z.object({ message: z.string() }))
      .mutation(async ({ input }) => {
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: `You are an expert on Italian Futurism (Futurismo Italiano), a revolutionary art movement from the early 20th century. 
              You provide educational responses about Marinetti, Boccioni, Balla, and other futurist artists and their works.
              You can also provide hints for quiz questions about futurism.
              Keep responses concise and engaging, using Portuguese language.`,
            },
            {
              role: "user",
              content: input.message,
            },
          ],
        });

        return {
          response: response.choices[0]?.message?.content || "Desculpe, não consegui gerar uma resposta.",
        };
      }),
  }),

  // Certificate System
  certificate: router({
    getUserCertificate: protectedProcedure.query(async ({ ctx }) => {
      const certificate = await db.getCertificateByUserId(ctx.user.id);
      return certificate;
    }),

    generateCertificate: protectedProcedure.mutation(async ({ ctx }) => {
      const progress = await db.getUserProgress(ctx.user.id);
      
      if (!progress || progress.length < 5) {
        throw new Error("User must complete all modules to get a certificate");
      }

      const certificateUrl = `https://certificates.example.com/${ctx.user.id}-${Date.now()}.pdf`;
      
      await db.createCertificate(ctx.user.id, certificateUrl, "");
      
      await notifyOwner({
        title: "🏆 Novo Certificado Gerado",
        content: `${ctx.user.name} recebeu um certificado de conclusão!`,
      });

      return { certificateUrl };
    }),
  }),
});

export type AppRouter = typeof appRouter;
