const { randomUUID } = require('crypto');

const PRIVATE_CONSTRUCTOR = Symbol('PRIVATE_CONSTRUCTOR');

class Authenticator {
  constructor(token) {
    if (token !== PRIVATE_CONSTRUCTOR) {
      throw new Error('Use Authenticator.getInstance() instead of new Authenticator()');
    }

    this.users = new Map();
    this.sessions = new Map();
  }

  static getInstance() {
    if (!Authenticator.instance) {
      Authenticator.instance = new Authenticator(PRIVATE_CONSTRUCTOR);
    }

    return Authenticator.instance;
  }

  register(username, password, role = 'user') {
    if (this.users.has(username)) {
      throw new Error(`User "${username}" already exists`);
    }

    this.users.set(username, {
      username,
      password,
      role,
    });

    return this.users.get(username);
  }

  login(username, password) {
    const user = this.users.get(username);

    if (!user || user.password !== password) {
      throw new Error('Invalid username or password');
    }

    const sessionToken = randomUUID();
    this.sessions.set(sessionToken, {
      username: user.username,
      role: user.role,
      createdAt: new Date(),
    });

    return sessionToken;
  }

  logout(sessionToken) {
    return this.sessions.delete(sessionToken);
  }

  isAuthenticated(sessionToken) {
    return this.sessions.has(sessionToken);
  }

  getSession(sessionToken) {
    return this.sessions.get(sessionToken) || null;
  }

  getInfo() {
    return [
      `Registered users: ${this.users.size}`,
      `Active sessions: ${this.sessions.size}`,
    ].join('\n');
  }
}

Authenticator.instance = null;

module.exports = Authenticator;
