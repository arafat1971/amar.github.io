import { getDb } from './db';

export type Meal = {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  photoUri?: string | null;
  totalCalories: number;
  protein: number;
  carbs: number;
  fats: number;
};

export async function listMealsForDate(userId: string, date: string) {
  const db = await getDb();
  return db.getAllAsync<any>('SELECT * FROM meals WHERE userId=? AND date=? ORDER BY id DESC', [userId, date]);
}

