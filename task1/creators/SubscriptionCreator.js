class SubscriptionCreator {
  createSubscription(type) {
    throw new Error('Factory method createSubscription(type) must be implemented');
  }
}

module.exports = SubscriptionCreator;
