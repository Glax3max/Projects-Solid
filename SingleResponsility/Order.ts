export class Product{
    id !: string;
    name !: string;
    price !: number;

    constructor(id:string,name:string,price:number) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
};
export class Order {
    products : Product[] = [];


    addProducts(product:Product) {
        this.products.push(product);
    }

    getProducts() {
        return this.products;
    }

    removeProduct(productId: string) {
        this.products = this.products.filter(product => product.id !== productId);
    }


    calculatePricing() {
        return this.products.reduce((total,product)=>total+product.price,0);
    }

    generateInvoice() {
        console.log(`
Invoice Date: ${new Date().toDateString()}
-----------------------------------------
Product Name\t Price
        `)

        this.products.forEach((product)=> {
            console.log(`${product.name}\t\t${product.price}`);
        })
        console.log(`-----------------------------------`);
        console.log(`Total: ${this.calculatePricing()}`);
    }

    processPayment() {
        console.log("Payment process...")
        console.log("Payment proceed successfully")
        console.log("Added to accounting system!");
    }


}