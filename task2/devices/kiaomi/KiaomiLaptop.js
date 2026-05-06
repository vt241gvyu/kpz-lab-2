const Laptop = require('../Laptop');

class KiaomiLaptop extends Laptop {
  constructor() {
    super('Kiaomi', 'Kiaomi Notebook Plus', 950, 'Balanced laptop for study and work');
  }
}

module.exports = KiaomiLaptop;
