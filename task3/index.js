const Authenticator = require('./classes/Authenticator');

const firstAuthenticator = Authenticator.getInstance();
const secondAuthenticator = Authenticator.getInstance();

console.log('Singleton check');
console.log('---------------');
console.log(`Both variables reference the same object: ${firstAuthenticator === secondAuthenticator}`);

console.log('\nDirect constructor check');
console.log('------------------------');

try {
  new Authenticator();
} catch (error) {
  console.log(error.message);
}

console.log('\nAuthentication flow');
console.log('-------------------');

firstAuthenticator.register('student', 'kpz-lab', 'admin');
firstAuthenticator.register('guest', 'guest-pass');

const sessionToken = secondAuthenticator.login('student', 'kpz-lab');

console.log(`Session token created: ${sessionToken}`);
console.log(`Is authenticated through first variable: ${firstAuthenticator.isAuthenticated(sessionToken)}`);
console.log(`Is authenticated through second variable: ${secondAuthenticator.isAuthenticated(sessionToken)}`);
console.log(`Session user: ${firstAuthenticator.getSession(sessionToken).username}`);

secondAuthenticator.logout(sessionToken);

console.log(`Is authenticated after logout: ${firstAuthenticator.isAuthenticated(sessionToken)}`);

console.log('\nAuthenticator state');
console.log('-------------------');
console.log(secondAuthenticator.getInfo());
