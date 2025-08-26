import { getDb } from './db';

export type Goals = { calories: number; protein: number; carbs: number; fats: number };

export async function saveGoals(userId: string, goals: Goals) {
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO goals (userId, calories, protein, carbs, fats, updatedAt)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(userId) DO UPDATE SET calories=excluded.calories, protein=excluded.protein, carbs=excluded.carbs, fats=excluded.fats, updatedAt=excluded.updatedAt`,
    [userId, goals.calories, goals.protein, goals.carbs, goals.fats, Date.now()]
  );
}

export async function getGoals(userId: string): Promise<Goals | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<any>('SELECT calories, protein, carbs, fats FROM goals WHERE userId=?', [userId]);
  return row ? { calories: row.calories, protein: row.protein, carbs: row.carbs, fats: row.fats } : null;
}

