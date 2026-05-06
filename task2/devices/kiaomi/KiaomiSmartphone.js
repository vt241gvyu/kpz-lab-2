const Smartphone = require('../Smartphone');

class KiaomiSmartphone extends Smartphone {
  constructor() {
    super('Kiaomi', 'Kiaomi Redmi Pro', 430, 'Smartphone with good battery and bright screen');
  }
}

module.exports = KiaomiSmartphone;
