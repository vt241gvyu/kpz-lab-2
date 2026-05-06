class Virus {
  constructor(name, weight, age, type, children = []) {
    this.name = name;
    this.weight = weight;
    this.age = age;
    this.type = type;
    this.children = children;
  }

  clone() {
    const clonedChildren = this.children.map((child) => child.clone());

    return new Virus(
      this.name,
      this.weight,
      this.age,
      this.type,
      clonedChildren
    );
  }

  getInfo(level = 0) {
    const indent = '  '.repeat(level);
    const lines = [
      `${indent}- Virus: ${this.name}`,
      `${indent}  Weight: ${this.weight}`,
      `${indent}  Age: ${this.age}`,
      `${indent}  Type: ${this.type}`,
    ];

    this.children.forEach((child) => {
      lines.push(child.getInfo(level + 1));
    });

    return lines.join('\n');
  }
}

module.exports = Virus;
