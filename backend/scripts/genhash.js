const b = require('bcryptjs');
console.log(b.hashSync(process.argv[2] || 'qwertyuiop', 10));
