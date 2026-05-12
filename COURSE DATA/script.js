const courses = [
    {id:1,name:"React Baics",price:1000},
    {id:2,name:"Node Js fundamentals",price:1200},
    {id:3,name:"Advance ES6",price:800}
]
const books = document.getElementById("books").innerHTML = `
    ${courses.map(book =>
        `
        <div>
            <h2>Name: ${book.name}</h2>
            <h2>Price: ${book.price}</h2>
        </div>
        `
    )}
`
class Cart{
    constructor(){
        this.items = [];
    }
addCourse(course){
    this.items.push(course);
    console.log(`Added: ${course.name}`)
}
getTotal(){


    return this.items.reduce((sum, item)=> sum+item.price, 0);


}
}

function processPayment(amount){
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            amount>0?resolve(`Payment of $ ${amount} successfull`):reject("Payment Failed!")
        }, 1500);
    })
}
async function checkout(cart){
    try{
        const total = cart.getTotal();
        console.log(`= Total Amount: ${total}`);
        const result = await processPayment(total);
        console.log(result);
        console.log("Receipt generated");
    } catch(error){
        console.error(error);
    }
}
const cart = new Cart();
cart.addCourse(courses[1]);
cart.addCourse(courses[2]);
checkout(cart);