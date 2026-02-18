import type { PaymentMethod } from "./types";

export class Billet implements PaymentMethod {
  public getDiscountAmount(amount: number): number {
    return amount * 0.05;
  }
}
