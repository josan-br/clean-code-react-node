import { SubmitOrder } from "./use-cases/submit-order";
import { PostgresOrdersRepository } from "./repositories/postgres/postgres-orders-repository";

const postgresOrderRepository = new PostgresOrdersRepository()
const submitOrder = new SubmitOrder(postgresOrderRepository);

submitOrder.execute({
  total: 2000,
  customerDocument: "123.456.789-10",
});
