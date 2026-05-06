const DeviceFactory = require('./DeviceFactory');
const IProneLaptop = require('../devices/iprone/IProneLaptop');
const IProneNetbook = require('../devices/iprone/IProneNetbook');
const IProneEBook = require('../devices/iprone/IProneEBook');
const IProneSmartphone = require('../devices/iprone/IProneSmartphone');

class IProneFactory extends DeviceFactory {
  createLaptop() {
    return new IProneLaptop();
  }

  createNetbook() {
    return new IProneNetbook();
  }

  createEBook() {
    return new IProneEBook();
  }

  createSmartphone() {
    return new IProneSmartphone();
  }
}

module.exports = IProneFactory;
