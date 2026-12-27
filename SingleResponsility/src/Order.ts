export class Product {
    id !: string;
    name !: string;
    price !: number;

    constructor(id:string,name:string,price:number) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}


export class Order {
    products:Product[] = [];

    /* Adding product */
    addProduct(product:Product) {
        this.products.push(product);
    }

    /* Getting all the products */
    getProduct() {
        return this.products;
    }

    /* Remove Product*/
    removeProduct(productId:string) {
        this.products = this.products.filter((product)=>product.id != productId);
    }

    processPayment() {
        console.log(`Payment initiated.........`);
        console.log(`Payment processed successfully!`);
        console.log(`Added to accounting system!`);
    }
}
