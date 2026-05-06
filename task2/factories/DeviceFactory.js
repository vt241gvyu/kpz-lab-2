class DeviceFactory {
  createLaptop() {
    throw new Error('Method createLaptop() must be implemented');
  }

  createNetbook() {
    throw new Error('Method createNetbook() must be implemented');
  }

  createEBook() {
    throw new Error('Method createEBook() must be implemented');
  }

  createSmartphone() {
    throw new Error('Method createSmartphone() must be implemented');
  }
}

module.exports = DeviceFactory;
