// Simple admin config - in production use a proper user store and environment variables
module.exports = {
  ADMIN_USERNAME: process.env.ADMIN_USERNAME || 'user',
  // password: 'qwertyuiop' (bcrypt hash)
  ADMIN_PASSWORD_HASH: process.env.ADMIN_PASSWORD_HASH || '$2a$10$dLFvodp9m8ggTu/5Cs2b1uAat6inSz48VmZQltYnczyIAlEdI1Koy'
};
