class Character {
  constructor(characterType) {
    this.name = "";
    this.characterType = characterType;
    this.height = 0;
    this.bodyType = "";
    this.hairColor = "";
    this.eyeColor = "";
    this.clothes = "";
    this.inventory = [];
    this.actions = [];
  }

  getInfo() {
    return [
      `Name: ${this.name}`,
      `Type: ${this.characterType}`,
      `Height: ${this.height} cm`,
      `Body type: ${this.bodyType}`,
      `Hair color: ${this.hairColor}`,
      `Eye color: ${this.eyeColor}`,
      `Clothes: ${this.clothes}`,
      `Inventory: ${this.inventory.join(", ") || "empty"}`,
      `Actions: ${this.actions.join(", ") || "none"}`
    ].join("\n");
  }
}

module.exports = Character;
