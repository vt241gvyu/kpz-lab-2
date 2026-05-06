class CharacterDirector {
  createDreamHero(builder) {
    return builder
      .setName("Arthas")
      .setHeight(185)
      .setBodyType("athletic")
      .setHairColor("black")
      .setEyeColor("blue")
      .setClothes("silver armor")
      .addInventoryItem("sword")
      .addInventoryItem("shield")
      .addGoodDeed("saved the village")
      .addGoodDeed("protected the kingdom")
      .build();
  }

  createMainEnemy(builder) {
    return builder
      .setName("Mordek")
      .setHeight(200)
      .setBodyType("massive")
      .setHairColor("gray")
      .setEyeColor("red")
      .setClothes("dark cloak")
      .addInventoryItem("cursed axe")
      .addInventoryItem("black crystal")
      .addEvilDeed("burned the old fortress")
      .addEvilDeed("stole the royal artifact")
      .build();
  }
}

module.exports = CharacterDirector;
