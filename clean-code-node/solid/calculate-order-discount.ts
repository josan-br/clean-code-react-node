import type { PaymentMethod } from "./payment-methods/types";

export class CalculateOrderDiscount {
  constructor(private paymentMethod: PaymentMethod) {}

  public execute(amount: number) {
    return this.paymentMethod.getDiscountAmount(amount);
  }
}
