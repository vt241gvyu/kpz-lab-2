const Smartphone = require('../Smartphone');

class IProneSmartphone extends Smartphone {
  constructor() {
    super('IProne', 'IProne 15 Max', 1200, 'Flagship smartphone with advanced camera');
  }
}

module.exports = IProneSmartphone;
