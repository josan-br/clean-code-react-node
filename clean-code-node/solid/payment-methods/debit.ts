import type { Card, PaymentMethod } from "./types";

export class Debit implements PaymentMethod, Card {
  constructor(
    public number: string,
    public cvv: number,
    public expiration: string,
  ) {}

  public getDiscountAmount(amount: number): number {
    return amount * 0.05;
  }
}
