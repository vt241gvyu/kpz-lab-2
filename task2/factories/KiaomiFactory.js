const DeviceFactory = require('./DeviceFactory');
const KiaomiLaptop = require('../devices/kiaomi/KiaomiLaptop');
const KiaomiNetbook = require('../devices/kiaomi/KiaomiNetbook');
const KiaomiEBook = require('../devices/kiaomi/KiaomiEBook');
const KiaomiSmartphone = require('../devices/kiaomi/KiaomiSmartphone');

class KiaomiFactory extends DeviceFactory {
  createLaptop() {
    return new KiaomiLaptop();
  }

  createNetbook() {
    return new KiaomiNetbook();
  }

  createEBook() {
    return new KiaomiEBook();
  }

  createSmartphone() {
    return new KiaomiSmartphone();
  }
}

module.exports = KiaomiFactory;
