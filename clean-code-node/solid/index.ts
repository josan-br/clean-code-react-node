import { CalculateOrderDiscount } from "./calculate-order-discount";
import { Credit } from "./payment-methods/credit";

const creditPaymentMethod = new Credit("1234 5678 0987 6543", 123, "06/30", 6);

const calculateOrderDiscount = new CalculateOrderDiscount(creditPaymentMethod);

console.log({ discount: calculateOrderDiscount.execute(2000) });
