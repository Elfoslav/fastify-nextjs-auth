import Database from 'better-sqlite3';

const db = new Database('data.sqlite');

db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`);

const insertUserStmt = db.prepare(
  'INSERT INTO users (email, name, password_hash, created_at) VALUES (?, ?, ?, ?)'
);
const getUserByEmailStmt = db.prepare('SELECT * FROM users WHERE email = ?');
const getUserByIdStmt = db.prepare('SELECT id, email, name, created_at FROM users WHERE id = ?');

export type UserRecord = {
  id: number;
  email: string;
  name: string | null;
  password_hash: string;
  created_at: string;
};

export type PublicUser = Omit<UserRecord, 'password_hash'>;

export function getUserByEmail(email: string): UserRecord | undefined {
  return getUserByEmailStmt.get(email) as UserRecord | undefined;
}

export function getUserById(id: number): PublicUser | undefined {
  return getUserByIdStmt.get(id) as PublicUser | undefined;
}

export function createUser(input: {
  email: string;
  name?: string | null;
  passwordHash: string;
}): PublicUser {
  const createdAt = new Date().toISOString();
  const info = insertUserStmt.run(input.email, input.name ?? null, input.passwordHash, createdAt);
  return getUserById(Number(info.lastInsertRowid))!;
}

export default db;
