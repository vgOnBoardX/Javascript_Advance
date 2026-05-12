// class Library {
//     constructor(bookName, bookPrice) {
//         this.bookName = bookName;
//         this.bookPrice = bookPrice;
//     }
// }

// class Cart {
//     constructor() {
//         this.items = [];
//     }

//     addItem(product, quantity) {
//         this.items.push({ product, quantity });
//     }

//     total() {
//         let total = 0;
//         this.items.forEach(item => {
//             total += item.product.bookPrice * item.quantity;
//         });
//         return total;
//     }

//     showBook() {
//         this.items.forEach(item => {
//             console.log(
//                 `${item.quantity} X ${item.product.bookName} = ${item.product.bookPrice} * ${item.quantity}`
//             );
//         });
//         console.log(`Total: ${this.total()}`);
//     }
// }

// const b1 = new Library("X", 200);
// const cart = new Cart();

// cart.addItem(b1, 1);
// cart.showBook();
