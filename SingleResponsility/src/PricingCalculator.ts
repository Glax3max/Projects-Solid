import { Product } from "./Order";

export class PricingCalculator{
    
    calculatePrice(products: Product[]):number {
        return products.reduce((total,product)=>total+product.price,0);
    }
}