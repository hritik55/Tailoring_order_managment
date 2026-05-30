//import * as SQLite from "expo-sqlite";
//const db = SQLite.openDatabaseAsync("tailor.db");

export async function initiailizeDatabase(db) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS bookings (
        id TEXT PRIMARY KEY,
        createdAt TEXT,
        deliveryDate TEXT,
        status TEXT,
        customerName TEXT,
        customerPhone TEXT,
        customerEmail TEXT,
        description TEXT,
        measurements TEXT
        );`);
}
