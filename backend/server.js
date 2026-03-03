'use strict';

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Calculate Shannon / pool entropy for a password.
 * Entropy (bits) = length × log₂(poolSize)
 */
function calculateEntropy(password) {
  let poolSize = 0;
  if (/[a-z]/.test(password)) poolSize += 26;
  if (/[A-Z]/.test(password)) poolSize += 26;
  if (/[0-9]/.test(password)) poolSize += 10;
  if (/[^a-zA-Z0-9]/.test(password)) poolSize += 32;

  if (poolSize === 0) return 0;
  return Math.round(password.length * Math.log2(poolSize) * 10) / 10;
}

/**
 * Derive per-password improvement suggestions.
 */
function generateSuggestions(password) {
  const suggestions = [];

  if (password.length < 8) {
    suggestions.push('Password is critically short — use at least 8 characters.');
  } else if (password.length < 12) {
    suggestions.push('Increase length to 12+ characters for stronger security.');
  }

  if (!/[A-Z]/.test(password)) {
    suggestions.push('Add at least one uppercase letter (A–Z).');
  }
  if (!/[a-z]/.test(password)) {
    suggestions.push('Add at least one lowercase letter (a–z).');
  }
  if (!/[0-9]/.test(password)) {
    suggestions.push('Include at least one digit (0–9).');
  }
  if (!/[^a-zA-Z0-9]/.test(password)) {
    suggestions.push('Add special characters such as !@#$%^&*()_+-=.');
  }
  if (/(.)\1{2,}/.test(password)) {
    suggestions.push('Avoid repeating the same character three or more times in a row.');
  }
  if (/^[a-zA-Z]+$/.test(password)) {
    suggestions.push('Using only letters is weak — add numbers and symbols.');
  }
  if (/^[0-9]+$/.test(password)) {
    suggestions.push('Using only digits is very weak — mix in letters and symbols.');
  }

  const COMMON_PATTERNS = [
    'password', 'passw0rd', '123456', '12345678', 'qwerty', 'abc123',
    'letmein', 'admin', 'welcome', 'login', 'master', 'dragon', 'monkey',
    'shadow', 'sunshine', 'princess', 'football', 'iloveyou',
  ];
  const lower = password.toLowerCase();
  if (COMMON_PATTERNS.some((p) => lower.includes(p))) {
    suggestions.push('Avoid common words or patterns found in dictionary attacks.');
  }

  if (/^(.+)\1+$/.test(password)) {
    suggestions.push('Avoid repeating sequences (e.g. "abcabc").');
  }

  if (/^[a-zA-Z0-9]{1,6}$/.test(password)) {
    suggestions.push('Consider using a passphrase — four random words are stronger than a short complex string.');
  }

  return suggestions;
}

// ── Routes ──────────────────────────────────────────────────────────────────

/** Health check */
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/**
 * POST /api/analyze
 * Body: { password: string }
 * Returns entropy, suggestions, character-type flags, and length.
 * NOTE: This endpoint intentionally does NOT log passwords.
 */
app.post('/api/analyze', (req, res) => {
  const { password } = req.body;

  if (typeof password !== 'string' || password.length === 0) {
    return res.status(400).json({ error: 'A non-empty password string is required.' });
  }

  if (password.length > 512) {
    return res.status(400).json({ error: 'Password exceeds maximum allowed length (512 chars).' });
  }

  const entropy = calculateEntropy(password);
  const suggestions = generateSuggestions(password);

  const charTypes = {
    hasLowercase: /[a-z]/.test(password),
    hasUppercase: /[A-Z]/.test(password),
    hasNumbers: /[0-9]/.test(password),
    hasSymbols: /[^a-zA-Z0-9]/.test(password),
  };

  // Rough server-side strength label (backup for clients without zxcvbn)
  const typeCount = Object.values(charTypes).filter(Boolean).length;
  let serverStrength = 'Very Weak';
  if (entropy >= 80 && typeCount >= 4) serverStrength = 'Very Strong';
  else if (entropy >= 60 && typeCount >= 3) serverStrength = 'Strong';
  else if (entropy >= 40 && typeCount >= 2) serverStrength = 'Fair';
  else if (entropy >= 25) serverStrength = 'Weak';

  return res.json({
    entropy,
    suggestions,
    charTypes,
    length: password.length,
    serverStrength,
  });
});

// ── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`[password-auditor] Backend listening on http://localhost:${PORT}`);
});
