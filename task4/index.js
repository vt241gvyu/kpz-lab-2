const Virus = require('./Virus');

const grandChildVirus1 = new Virus('Grand Child Virus 1', 0.15, 1, 'RNA');
const grandChildVirus2 = new Virus('Grand Child Virus 2', 0.2, 1, 'DNA');

const childVirus1 = new Virus('Child Virus 1', 0.5, 3, 'RNA', [
  grandChildVirus1,
]);

const childVirus2 = new Virus('Child Virus 2', 0.7, 4, 'DNA', [
  grandChildVirus2,
]);

const virusParent = new Virus('Parent Virus', 1.5, 10, 'Hybrid', [
  childVirus1,
  childVirus2,
]);

console.log('Original virus family');
console.log('---------------------');
console.log(virusParent.getInfo());

const clonedVirus = virusParent.clone();

console.log('\nCloned virus family');
console.log('-------------------');
console.log(clonedVirus.getInfo());

console.log('\nObject reference checks');
console.log('-----------------------');
console.log(`Parent objects are different: ${virusParent !== clonedVirus}`);
console.log(`First child objects are different: ${virusParent.children[0] !== clonedVirus.children[0]}`);
console.log(
  `First grandchild objects are different: ${
    virusParent.children[0].children[0] !== clonedVirus.children[0].children[0]
  }`
);

clonedVirus.name = 'Cloned Parent Virus';
clonedVirus.children[0].age = 8;
clonedVirus.children[0].children[0].name = 'Changed Grand Child Virus 1';

console.log('\nOriginal virus family after changing clone');
console.log('------------------------------------------');
console.log(virusParent.getInfo());

console.log('\nCloned virus family after changes');
console.log('---------------------------------');
console.log(clonedVirus.getInfo());
