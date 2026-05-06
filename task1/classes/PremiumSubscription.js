const Subscription = require('./Subscription');

class PremiumSubscription extends Subscription {
  constructor() {
    super(
      'Premium Subscription',
      250,
      1,
      ['All Basic Channels', 'Movies', 'Sport Premium', 'Kids', 'Music'],
      ['4K quality', '4 devices', 'Offline viewing']
    );
  }
}

module.exports = PremiumSubscription;
