import { Order } from "../../domain/purchases/order";
import { OrdersRepository } from "../orders-repository";

export class PostgresOrdersRepository implements OrdersRepository {
  public async create(order: Order): Promise<void> {
    // salva a order no banco de dados
  }
}
