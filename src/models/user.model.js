import db from "../db/db.js";

// ищем пользователя по почте
export async function findUserByEmail(email) {
  const query = db.prepare("SELECT * FROM users WHERE email = ?");
  return query.get(email) || null;
}

// создание нью юзера
export async function createUser(email, passwordHash, role) {
  const query = db.prepare(
    "INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)"
  );
  const result = query.run(email, passwordHash, role);
  return result.lastInsertRowId;
}

// ищем пользователя по айдишнику
export async function findUserById(id) {
  const query = db.prepare(
    "SELECT id, email, role, created_at, last_login FROM users WHERE id = ?"
  );
  return query.get(id) || null;
}

// получаем всех пользователей
export async function getAllUsers() {
  const query = db.prepare(
    "SELECT id, email, role, created_at, last_login FROM users"
  );
  return query.all();
}

// сохраняем рефреш токен
export async function saveRefreshToken(userId, tokenHash, expiresAt) {
  const query = db.prepare(
    "INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES (?, ?, ?)"
  );
  query.run(userId, tokenHash, expiresAt);
}

// поиск рефреш токена
export async function findAllRefreshTokens(tokenHash) {
  const query = db.prepare("SELECT * FROM refresh_tokens WHERE token_hash = ?");
  return query.get(tokenHash) || null;
}

// удаляем рефреш токен
export async function deleteRefreshToken(tokenHash) {
  const query = db.prepare("DELETE FROM refresh_tokens WHERE token_hash = ?");
  query.run(tokenHash);
}

// удаляем рефреш токен для пользователя
export async function deleteAllRefreshTokensForUser(userId) {
  const query = db.prepare("DELETE FROM refresh_tokens WHERE user_id = ?");
  query.run(userId);
}
