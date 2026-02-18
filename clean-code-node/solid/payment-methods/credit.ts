import type { Card, PaymentMethod } from "./types";

export class Credit implements PaymentMethod, Card {
  constructor(
    public number: string,
    public cvv: number,
    public expiration: string,
    private installments: number,
  ) {
    //
  }

  public getDiscountAmount(amount: number): number {
    if (this.installments === 1) {
      return amount * 0.1;
    }

    if (this.installments <= 6) {
      return amount * 0.02;
    }

    return 0;
  }
}
