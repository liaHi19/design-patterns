interface Button {
  render(): void;
  onClick(f: Function): void;
}

interface Checkbox {
  render(): void;
  toggle(): void;
}

interface GUIFactory {
  createButton(): Button;
  createCheckbox(button: Button): Checkbox;
}

class WindowsButton implements Button {
  public render(): void {
    console.log("Render Windows button");
  }
  public onClick(f: Function): void {
    console.log("Windows button was clicked");
    f();
  }
}

class MacOSButton implements Button {
  public render(): void {
    console.log("Render MacOS button");
  }
  public onClick(f: Function): void {
    console.log("MacOS button was clicked");
    f();
  }
}

class WindowsCheckbox implements Checkbox {
  private button: Button;
  constructor(button: Button) {
    this.button = button;
  }

  render(): void {
    console.log("Render checkbox in Windows style");
  }
  toggle(): void {
    this.button.onClick(() => console.log("Checkbox state toggled"));
  }
}

class MacOSCheckbox implements Checkbox {
  private button: Button;
  constructor(button: Button) {
    this.button = button;
  }
  render(): void {
    console.log("Render checkbox in MacOS style");
  }

  toggle(): void {
    this.button.onClick(() => console.log("Checkbox state toggled"));
  }
}

class WindowsFactory implements GUIFactory {
  public createButton(): Button {
    return new WindowsButton();
  }
  public createCheckbox(button: Button): Checkbox {
    return new WindowsCheckbox(button);
  }
}

class MacOSFactory implements GUIFactory {
  public createButton(): Button {
    return new MacOSButton();
  }
  public createCheckbox(button: Button): Checkbox {
    return new MacOSCheckbox(button);
  }
}

// Client code
function renderUI(factory: GUIFactory) {
  const button = factory.createButton();
  const checkbox = factory.createCheckbox(button);

  button.render();
  button.onClick(() => {
    console.log("Button clicked");
  });

  checkbox.render();
  checkbox.toggle();
}

renderUI(new WindowsFactory());
renderUI(new MacOSFactory());
