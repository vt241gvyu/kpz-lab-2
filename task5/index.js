const HeroBuilder = require("./builders/HeroBuilder");
const EnemyBuilder = require("./builders/EnemyBuilder");
const CharacterDirector = require("./CharacterDirector");

const director = new CharacterDirector();

const heroBuilder = new HeroBuilder();
const enemyBuilder = new EnemyBuilder();

const dreamHero = director.createDreamHero(heroBuilder);
const mainEnemy = director.createMainEnemy(enemyBuilder);

console.log("=== Dream Hero created by Director ===");
console.log(dreamHero.getInfo());

console.log("\n=== Main Enemy created by Director ===");
console.log(mainEnemy.getInfo());

const manualHero = new HeroBuilder()
  .setName("Luna")
  .setHeight(170)
  .setBodyType("fast")
  .setHairColor("white")
  .setEyeColor("green")
  .setClothes("leather armor")
  .addInventoryItem("bow")
  .addInventoryItem("healing potion")
  .addGoodDeed("helped lost travelers")
  .build();

console.log("\n=== Hero created manually with fluent interface ===");
console.log(manualHero.getInfo());
