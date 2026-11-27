interface ShapeProperties {
  color: string;
  x: number;
  y: number;
}

abstract class Shape {
  constructor(public properties: ShapeProperties) {
    this.properties = properties;
  }

  public abstract clone(): Shape;
}

class Rectangle extends Shape {
  constructor(
    properties: ShapeProperties,
    public width: number,
    public height: number,
  ) {
    super(properties);
  }
  public clone(): Rectangle {
    let clonedProperties: ShapeProperties = {
      color: this.properties.color,
      x: this.properties.x,
      y: this.properties.y,
    };

    return new Rectangle(clonedProperties, this.width, this.height);
  }
}

class Circle extends Shape {
  constructor(
    properties: ShapeProperties,
    public radius: number,
  ) {
    super(properties);
  }

  public clone(): Circle {
    const clone = Object.create(this);
    clone.properties = { ...this.properties };
    return clone;
  }
}

const blueCircle: Shape = new Circle({ color: "blue", x: 1, y: 2 }, 10);

const redCircle = blueCircle.clone();
redCircle.properties.color = "red";

console.log(blueCircle, redCircle);
