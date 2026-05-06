const Subscription = require('./Subscription');

class DomesticSubscription extends Subscription {
  constructor() {
    super(
      'Domestic Subscription',
      120,
      1,
      ['News', 'Family Movies', 'Music', 'Sport Basic'],
      ['HD quality', '1 device']
    );
  }
}

module.exports = DomesticSubscription;
