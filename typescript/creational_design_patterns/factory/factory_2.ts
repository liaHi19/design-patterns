abstract class PaymentProcessor {
  constructor(public amount: number) {}
  abstract processPayment(): void;
}

class PaypalProcessor extends PaymentProcessor {
  processPayment(): void {
    console.log(`Paypal - ${this.amount}`);
  }
}

class StripeProcessor extends PaymentProcessor {
  processPayment(): void {
    console.log(`Stripe - ${this.amount}`);
  }
}

class BankTransferProcessor extends PaymentProcessor {
  processPayment(): void {
    console.log(`Bank Transfer - ${this.amount}`);
  }
}

class PaymentProcessorFactory {
  public createProcessor(
    type: "paypal" | "stripe" | "bank",
    amount: number,
  ): PaymentProcessor {
    switch (type) {
      case "paypal":
        return new PaypalProcessor(amount);
      case "stripe":
        return new StripeProcessor(amount);
      case "bank":
        return new BankTransferProcessor(amount);
      default:
        throw new Error("Invalid type");
    }
  }
}

const paymentFactory = new PaymentProcessorFactory();
const stripe = paymentFactory.createProcessor("stripe", 100);
const paypal = paymentFactory.createProcessor("paypal", 200);

stripe.processPayment();
paypal.processPayment();
