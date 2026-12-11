class Singleton {
  private static instance: Singleton;
  private static _value: number;

  private constructor() {}

  public static getSingleton(): Singleton {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }

    return Singleton.instance;
  }
  set value(value: number) {
    Singleton._value = value;
  }

  get value() {
    return Singleton._value;
  }
}

let instance1 = Singleton.getSingleton();
let instance2 = Singleton.getSingleton();

instance1.value = 10;

console.log(instance1.value);
console.log(instance2.value);
console.log(instance1 === instance2);

class Logger {
  private static instance: Logger;

  private constructor() {}

  public static getInstance() {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public log(msg: string) {
    const timestamp = new Date();
    console.log(`${timestamp.toLocaleString()} - ${msg}`);
  }
}
let logger1 = Logger.getInstance();
logger1.log("First message");

let logger2 = Logger.getInstance();
logger2.log("Message 2");
