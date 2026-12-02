abstract class Car {
  constructor(
    public model: string,
    public productionYear: number,
  ) {}
  public abstract displayCarInfo(): void;
}

class Sedan extends Car {
  public displayCarInfo(): void {
    console.log(
      `This is Sedan. Model - ${this.model}, Production year - ${this.productionYear}`,
    );
  }
}

class SUV extends Car {
  public displayCarInfo(): void {
    console.log(
      `This is SUV. Model - ${this.model}, Production year - ${this.productionYear}`,
    );
  }
}

class Hatchback extends Car {
  public displayCarInfo(): void {
    console.log(
      `This is Hatchback. Model - ${this.model}, Production year - ${this.productionYear}`,
    );
  }
}

class CarFactory {
  public createCar(
    type: "sedan" | "suv" | "hatchback",
    model: string,
    productionYear: number,
  ) {
    switch (type) {
      case "sedan":
        return new Sedan(model, productionYear);
      case "suv":
        return new SUV(model, productionYear);
      case "hatchback":
        return new Hatchback(model, productionYear);
      default:
        throw new Error("Invalid car type");
    }
  }
}

const carFactory = new CarFactory();
const sedan = carFactory.createCar("sedan", "sedanM", 1992);
sedan.displayCarInfo();
