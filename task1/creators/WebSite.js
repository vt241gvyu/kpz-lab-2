const SubscriptionCreator = require('./SubscriptionCreator');
const DomesticSubscription = require('../classes/DomesticSubscription');
const EducationalSubscription = require('../classes/EducationalSubscription');
const PremiumSubscription = require('../classes/PremiumSubscription');

class WebSite extends SubscriptionCreator {
  createSubscription(type) {
    switch (type) {
      case 'domestic':
        return new DomesticSubscription();
      case 'educational':
        return new EducationalSubscription();
      case 'premium':
        return new PremiumSubscription();
      default:
        throw new Error(`Unknown subscription type: ${type}`);
    }
  }
}

module.exports = WebSite;
