const Character = require("../Character");
const CharacterBuilder = require("./CharacterBuilder");

class HeroBuilder extends CharacterBuilder {
  constructor() {
    super();
    this.character = new Character("Hero");
  }

  setName(name) {
    this.character.name = name;
    return this;
  }

  setHeight(height) {
    this.character.height = height;
    return this;
  }

  setBodyType(bodyType) {
    this.character.bodyType = bodyType;
    return this;
  }

  setHairColor(hairColor) {
    this.character.hairColor = hairColor;
    return this;
  }

  setEyeColor(eyeColor) {
    this.character.eyeColor = eyeColor;
    return this;
  }

  setClothes(clothes) {
    this.character.clothes = clothes;
    return this;
  }

  addInventoryItem(item) {
    this.character.inventory.push(item);
    return this;
  }

  addGoodDeed(deed) {
    this.character.actions.push(`Good deed: ${deed}`);
    return this;
  }

  build() {
    return this.character;
  }
}

module.exports = HeroBuilder;
