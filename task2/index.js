const IProneFactory = require('./factories/IProneFactory');
const KiaomiFactory = require('./factories/KiaomiFactory');
const BalaxyFactory = require('./factories/BalaxyFactory');

function createDevices(factory) {
  return [
    factory.createLaptop(),
    factory.createNetbook(),
    factory.createEBook(),
    factory.createSmartphone(),
  ];
}

const factories = [
  { name: 'IProneFactory', factory: new IProneFactory() },
  { name: 'KiaomiFactory', factory: new KiaomiFactory() },
  { name: 'BalaxyFactory', factory: new BalaxyFactory() },
];

factories.forEach((item) => {
  console.log(`\nDevices created by ${item.name}`);
  console.log('------------------------------');

  const devices = createDevices(item.factory);

  devices.forEach((device, index) => {
    console.log(`\n${index + 1}.`);
    console.log(device.getInfo());
  });
});
