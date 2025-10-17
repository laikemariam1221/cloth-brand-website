const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const adminConfig = require('../config/admin');

const JWT_SECRET = process.env.JWT_SECRET || 'replace_this_with_a_strong_secret';

exports.login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Missing credentials' });

  if (username !== adminConfig.ADMIN_USERNAME) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const valid = await bcrypt.compare(password, adminConfig.ADMIN_PASSWORD_HASH);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '8h' });
  res.json({ token });
};

exports.verifyToken = (req, res, next) => {
  // Allow public access to category endpoints regardless of token state.
  // This ensures category routes remain free even if verifyToken is accidentally
  // applied in a router or globally elsewhere.
  try {
    const path = req.originalUrl || req.url || '';
    if (typeof path === 'string' && path.startsWith('/api/categories')) {
      return next();
    }
  } catch (e) {
    // ignore and continue to normal verification
  }
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'No token' });
  const token = auth.split(' ')[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.admin = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};
