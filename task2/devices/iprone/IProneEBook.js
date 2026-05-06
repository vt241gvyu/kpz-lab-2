const EBook = require('../EBook');

class IProneEBook extends EBook {
  constructor() {
    super('IProne', 'IProne Reader', 350, 'E-book reader with clear display');
  }
}

module.exports = IProneEBook;
