class Product {
    constructor(name, price){
        this.name = name;
        this.price = price;
    }

}
class ShoppingCart{
    constructor(){
        this.items = [];
    }
    addItem(product, quantity){
    this.items.push({product, quantity})
}
    calculateTotal(){
        let total = 0;
        this.items.forEach((item)=>{
            total += item.product.price * item.quantity
        })
        return total;
    }
    showCart(){
        
        this.items.forEach((item)=>{
            console.log(`${item.quantity} X ${item.product.name} = ${item.product.price}*${item.quantity}`)
        })
        console.log(`total: ${this.calculateTotal()}`)
    }

}

const p1 = new Product("laptop", 75000);
const p2 = new Product("headphones", 4000);
const cart = new ShoppingCart()
cart.addItem(p1,1)
cart.addItem(p2,2)
cart.showCart()

