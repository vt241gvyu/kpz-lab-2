const EBook = require('../EBook');

class KiaomiEBook extends EBook {
  constructor() {
    super('Kiaomi', 'Kiaomi Ink Reader', 180, 'Affordable e-book reader with long battery life');
  }
}

module.exports = KiaomiEBook;
