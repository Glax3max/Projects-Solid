import { Product,Order } from "./Order.ts";

const product1 = new Product('1',"Laptop",200);
const product2 = new Product('2',"Phone",300);
const product3 = new Product('3',"Tablet",200);


const order = new Order();

order.addProducts(product1);
order.addProducts(product2);
order.addProducts(product3);

order.generateInvoice();
order.processPayment();