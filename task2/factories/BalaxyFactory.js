const DeviceFactory = require('./DeviceFactory');
const BalaxyLaptop = require('../devices/balaxy/BalaxyLaptop');
const BalaxyNetbook = require('../devices/balaxy/BalaxyNetbook');
const BalaxyEBook = require('../devices/balaxy/BalaxyEBook');
const BalaxySmartphone = require('../devices/balaxy/BalaxySmartphone');

class BalaxyFactory extends DeviceFactory {
  createLaptop() {
    return new BalaxyLaptop();
  }

  createNetbook() {
    return new BalaxyNetbook();
  }

  createEBook() {
    return new BalaxyEBook();
  }

  createSmartphone() {
    return new BalaxySmartphone();
  }
}

module.exports = BalaxyFactory;
