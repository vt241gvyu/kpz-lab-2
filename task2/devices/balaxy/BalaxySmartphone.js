const Smartphone = require('../Smartphone');

class BalaxySmartphone extends Smartphone {
  constructor() {
    super('Balaxy', 'Balaxy S Ultra', 1000, 'Premium smartphone with large display');
  }
}

module.exports = BalaxySmartphone;
