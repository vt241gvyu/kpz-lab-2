const SubscriptionCreator = require('./SubscriptionCreator');
const DomesticSubscription = require('../classes/DomesticSubscription');
const EducationalSubscription = require('../classes/EducationalSubscription');
const PremiumSubscription = require('../classes/PremiumSubscription');

class ManagerCall extends SubscriptionCreator {
  createSubscription(type) {
    let subscription;

    switch (type) {
      case 'domestic':
        subscription = new DomesticSubscription();
        break;
      case 'educational':
        subscription = new EducationalSubscription();
        break;
      case 'premium':
        subscription = new PremiumSubscription();
        break;
      default:
        throw new Error(`Unknown subscription type: ${type}`);
    }

    subscription.addFeature('Personal manager consultation');
    subscription.addFeature('Individual offer');

    return subscription;
  }
}

module.exports = ManagerCall;
