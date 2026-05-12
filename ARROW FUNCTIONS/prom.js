// let stat = false
// let prom = new Promise((resolve, reject)=>{
//     if(stat){
//         resolve("I am passed")
//     }
//     else{
//         reject("I am failed")
//     }
// })
// console.log(prom);

// function prom(param){
//     return new Promise((resolve, reject)=>{


//     if(param){
//         resolve("I am passed")
//     }
//     else{
//         reject("I am failed")
//     }
// })
// }
// console.log(prom(true))

// let pro1 = new Promise((resolve, reject)=>{
//     setTimeout(()=>{
//         console.log("I am promise 1");
//         resolve(100);
//     }, 1*1000)
// })
// let pro2 = new Promise((resolve, reject)=>{
//     setTimeout(()=>{
//         console.log("I am promise 2");
//         resolve(200);
//     }, 2*1000)
// })
// let pro3 = new Promise((resolve, reject)=>{
//     setTimeout(()=>{
//         console.log("I am promise 3");
//         resolve(300);
//     }, 3*1000)
// })
// Promise.all([pro1, pro2, pro3]).then((result)=>{
//     console.log(`Result: ${result}`)
// })
// .catch((error)=>console.log(`Error occurred : ${error}`))
