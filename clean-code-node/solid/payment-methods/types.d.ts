export interface PaymentMethod {
  getDiscountAmount(amount: number): number;
}

export interface Card {
  number: string;
  cvv: number;
  expiration: string;
}
