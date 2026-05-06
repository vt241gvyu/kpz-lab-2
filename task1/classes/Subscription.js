class Subscription {
  constructor(name, monthlyFee, minPeriod, channels, features) {
    this.name = name;
    this.monthlyFee = monthlyFee;
    this.minPeriod = minPeriod;
    this.channels = channels;
    this.features = features;
  }

  addFeature(feature) {
    this.features.push(feature);
  }

  applyDiscount(percent) {
    this.monthlyFee = Math.round(this.monthlyFee * (1 - percent / 100));
  }

  getInfo() {
    return [
      `Subscription: ${this.name}`,
      `Monthly fee: ${this.monthlyFee} UAH`,
      `Minimum period: ${this.minPeriod} month(s)`,
      `Channels: ${this.channels.join(', ')}`,
      `Features: ${this.features.join(', ')}`,
    ].join('\n');
  }
}

module.exports = Subscription;
