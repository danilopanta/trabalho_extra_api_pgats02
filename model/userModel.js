const bcrypt = require('bcryptjs');

// In-memory user database
const users = [
  {
    username: 'danilo', 
    password: bcrypt.hashSync('654321', 8), 
    favorecidos: [ 'jose' ], 
    saldo: 10000
  },
  {
    username: 'jose', 
    password: bcrypt.hashSync('654321', 8), 
    favorecidos: [ 'danilo' ], 
    saldo: 10000
  }
];

module.exports = {
  users
};
