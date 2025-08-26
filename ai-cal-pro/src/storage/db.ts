import * as SQLite from 'expo-sqlite';

let database: SQLite.SQLiteDatabase | null = null;

export async function getDb() {
  if (!database) {
    database = await SQLite.openDatabaseAsync('aicalpro.db');
    await database.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY NOT NULL,
        email TEXT,
        name TEXT
      );
      CREATE TABLE IF NOT EXISTS goals (
        userId TEXT NOT NULL,
        calories INTEGER,
        protein INTEGER,
        carbs INTEGER,
        fats INTEGER,
        updatedAt INTEGER,
        PRIMARY KEY(userId)
      );
      CREATE TABLE IF NOT EXISTS meals (
        id TEXT PRIMARY KEY NOT NULL,
        userId TEXT NOT NULL,
        date TEXT NOT NULL,
        photoUri TEXT,
        totalCalories INTEGER,
        protein INTEGER,
        carbs INTEGER,
        fats INTEGER
      );
      CREATE TABLE IF NOT EXISTS meal_items (
        id TEXT PRIMARY KEY NOT NULL,
        mealId TEXT NOT NULL,
        name TEXT,
        calories INTEGER,
        protein INTEGER,
        carbs INTEGER,
        fats INTEGER,
        servings REAL
      );
      CREATE TABLE IF NOT EXISTS weights (
        id TEXT PRIMARY KEY NOT NULL,
        userId TEXT NOT NULL,
        date TEXT NOT NULL,
        weightKg REAL
      );
    `);
  }
  return database;
}

