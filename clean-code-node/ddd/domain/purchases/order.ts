export class Order {
  public createdAt: Date;

  constructor(
    public total: number,
    public customerDocument: string,
  ) {
    this.createdAt = new Date();
  }
}
