class Smartphone {
  constructor(brand, model, price, description) {
    this.brand = brand;
    this.model = model;
    this.price = price;
    this.description = description;
  }

  getInfo() {
    return [
      'Device type: Smartphone',
      `Brand: ${this.brand}`,
      `Model: ${this.model}`,
      `Price: ${this.price} USD`,
      `Description: ${this.description}`,
    ].join('\n');
  }
}

module.exports = Smartphone;
