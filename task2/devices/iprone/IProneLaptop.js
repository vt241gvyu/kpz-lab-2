const Laptop = require('../Laptop');

class IProneLaptop extends Laptop {
  constructor() {
    super('IProne', 'IProneBook Pro 15', 1800, 'Powerful laptop for work and media');
  }
}

module.exports = IProneLaptop;
