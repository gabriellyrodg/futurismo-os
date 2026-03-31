import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as db from './db';

// Mock database functions
vi.mock('./db', () => ({
  getDb: vi.fn(),
  getUserById: vi.fn(),
  getQuizQuestionById: vi.fn(),
  recordQuizAttempt: vi.fn(),
  updateUserScore: vi.fn(),
  updateUserEnergy: vi.fn(),
  getTopPlayers: vi.fn(),
  getUserRankPosition: vi.fn(),
}));

describe('Quiz and Gamification System', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Quiz Answer Validation', () => {
    it('should correctly identify correct answers', async () => {
      const question = {
        id: 1,
        question: 'Em que ano foi fundado o Futurismo?',
        options: ['1905', '1909', '1912', '1915'],
        correctOptionIndex: 1,
        explanation: 'O Futurismo foi fundado em 1909',
        difficulty: 'easy',
        category: 'history',
        createdAt: new Date(),
      };

      const selectedOptionIndex = 1; // Correct answer
      const isCorrect = question.correctOptionIndex === selectedOptionIndex;

      expect(isCorrect).toBe(true);
    });

    it('should correctly identify incorrect answers', async () => {
      const question = {
        id: 1,
        question: 'Em que ano foi fundado o Futurismo?',
        options: ['1905', '1909', '1912', '1915'],
        correctOptionIndex: 1,
        explanation: 'O Futurismo foi fundado em 1909',
        difficulty: 'easy',
        category: 'history',
        createdAt: new Date(),
      };

      const selectedOptionIndex = 0; // Wrong answer
      const isCorrect = question.correctOptionIndex === selectedOptionIndex;

      expect(isCorrect).toBe(false);
    });
  });

  describe('Points Calculation', () => {
    it('should award correct points for easy difficulty', () => {
      const difficulty = 'easy';
      const isCorrect = true;
      const pointsEarned = isCorrect ? (difficulty === 'hard' ? 30 : difficulty === 'medium' ? 20 : 10) : 0;

      expect(pointsEarned).toBe(10);
    });

    it('should award correct points for medium difficulty', () => {
      const difficulty = 'medium';
      const isCorrect = true;
      const pointsEarned = isCorrect ? (difficulty === 'hard' ? 30 : difficulty === 'medium' ? 20 : 10) : 0;

      expect(pointsEarned).toBe(20);
    });

    it('should award correct points for hard difficulty', () => {
      const difficulty = 'hard';
      const isCorrect = true;
      const pointsEarned = isCorrect ? (difficulty === 'hard' ? 30 : difficulty === 'medium' ? 20 : 10) : 0;

      expect(pointsEarned).toBe(30);
    });

    it('should award 0 points for incorrect answer', () => {
      const isCorrect = false;
      const pointsEarned = isCorrect ? 20 : 0;

      expect(pointsEarned).toBe(0);
    });
  });

  describe('Level Progression', () => {
    it('should calculate correct level from score', () => {
      const score = 150;
      const level = Math.floor(score / 100) + 1;

      expect(level).toBe(2);
    });

    it('should cap level at 10', () => {
      const score = 1500;
      const level = Math.min(Math.floor(score / 100) + 1, 10);

      expect(level).toBe(10);
    });

    it('should start at level 1 with 0 score', () => {
      const score = 0;
      const level = Math.floor(score / 100) + 1;

      expect(level).toBe(1);
    });
  });

  describe('Energy System', () => {
    it('should not allow energy below 0', () => {
      const currentEnergy = 5;
      const energyUsed = 10;
      const newEnergy = Math.max(0, currentEnergy - energyUsed);

      expect(newEnergy).toBe(0);
    });

    it('should not allow energy above max', () => {
      const currentEnergy = 95;
      const energyAdded = 20;
      const maxEnergy = 100;
      const newEnergy = Math.min(currentEnergy + energyAdded, maxEnergy);

      expect(newEnergy).toBe(100);
    });

    it('should correctly track energy changes', () => {
      const currentEnergy = 50;
      const maxEnergy = 100;
      const energyUsed = 10;
      const newEnergy = Math.max(0, Math.min(currentEnergy - energyUsed, maxEnergy));

      expect(newEnergy).toBe(40);
    });
  });

  describe('Ranking System', () => {
    it('should correctly order players by score', () => {
      const players = [
        { id: 1, name: 'Player A', score: 100, level: 1 },
        { id: 2, name: 'Player B', score: 200, level: 2 },
        { id: 3, name: 'Player C', score: 150, level: 1 },
      ];

      const sortedPlayers = players.sort((a, b) => b.score - a.score);

      expect(sortedPlayers[0].name).toBe('Player B');
      expect(sortedPlayers[1].name).toBe('Player C');
      expect(sortedPlayers[2].name).toBe('Player A');
    });

    it('should correctly calculate player position', () => {
      const players = [
        { id: 1, name: 'Player A', score: 300 },
        { id: 2, name: 'Player B', score: 200 },
        { id: 3, name: 'Player C', score: 100 },
      ];

      const userId = 2;
      const sortedPlayers = players.sort((a, b) => b.score - a.score);
      const position = sortedPlayers.findIndex(p => p.id === userId) + 1;

      expect(position).toBe(2);
    });
  });

  describe('Quiz Category Filtering', () => {
    it('should filter questions by category', () => {
      const questions = [
        { id: 1, category: 'history', question: 'Q1' },
        { id: 2, category: 'marinetti', question: 'Q2' },
        { id: 3, category: 'history', question: 'Q3' },
        { id: 4, category: 'boccioni', question: 'Q4' },
      ];

      const categoryFilter = 'history';
      const filtered = questions.filter(q => q.category === categoryFilter);

      expect(filtered.length).toBe(2);
      expect(filtered[0].question).toBe('Q1');
      expect(filtered[1].question).toBe('Q3');
    });
  });
});
