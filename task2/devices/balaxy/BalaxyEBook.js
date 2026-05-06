const EBook = require('../EBook');

class BalaxyEBook extends EBook {
  constructor() {
    super('Balaxy', 'Balaxy Paper Read', 230, 'Comfortable reader for books and documents');
  }
}

module.exports = BalaxyEBook;
