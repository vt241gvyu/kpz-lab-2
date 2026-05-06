const Laptop = require('../Laptop');

class BalaxyLaptop extends Laptop {
  constructor() {
    super('Balaxy', 'Balaxy Book Ultra', 1400, 'Modern laptop with thin body and fast processor');
  }
}

module.exports = BalaxyLaptop;
