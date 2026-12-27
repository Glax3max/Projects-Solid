import { Product,Order } from './Order';
import { PricingCalculator } from './PricingCalculator';

const product1 = new Product("1","Phone",123);
const product2 = new Product("1","Tele",223);
const product3 = new Product("1","Yatch",323);


const order = new Order();

order.addProduct(product1);
order.addProduct(product2);
order.addProduct(product3);

const priceCalculator  = new PricingCalculator();
let amount  = priceCalculator.calculatePrice(order.getProduct());
console.log(`Total amount : ${amount}`);