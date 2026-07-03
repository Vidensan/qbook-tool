const crypto = require('crypto');

const SALT = Buffer.from('socratopia-salt-v1', 'utf-8');
const PASSWORD = 'socratopia-qbook-2026-lemin-menglu';
const KEY_LENGTH = 32;
const ITERATIONS = 100000;
const DIGEST = 'sha256';
const ALGORITHM = 'aes-256-cbc';
const IV_LENGTH = 16;

/**
 * Derives the AES-256 key using PBKDF2.
 */
function deriveKey() {
  return crypto.pbkdf2Sync(PASSWORD, SALT, ITERATIONS, KEY_LENGTH, DIGEST);
}

/**
 * Encrypts plaintext (UTF-8 string) into a Buffer.
 * Format: [IV (16 bytes)] [ciphertext]
 */
function encrypt(plaintext) {
  const key = deriveKey();
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  const encrypted = Buffer.concat([
    cipher.update(Buffer.from(plaintext, 'utf-8')),
    cipher.final()
  ]);
  return Buffer.concat([iv, encrypted]);
}

/**
 * Decrypts a Buffer that contains [IV (16 bytes)] [ciphertext].
 * Returns the original UTF-8 string.
 */
function decrypt(data) {
  if (data.length < IV_LENGTH + 1) {
    throw new Error('Invalid encrypted data: too short');
  }
  const key = deriveKey();
  const iv = data.subarray(0, IV_LENGTH);
  const ciphertext = data.subarray(IV_LENGTH);
  const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
  const decrypted = Buffer.concat([
    decipher.update(ciphertext),
    decipher.final()
  ]);
  return decrypted.toString('utf-8');
}

module.exports = { encrypt, decrypt };