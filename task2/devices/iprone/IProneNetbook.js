const Netbook = require('../Netbook');

class IProneNetbook extends Netbook {
  constructor() {
    super('IProne', 'IProneBook Air Mini', 1100, 'Small and light netbook for travel');
  }
}

module.exports = IProneNetbook;
