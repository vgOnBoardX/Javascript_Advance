// Synchronous Javascript example
console.log("Task 1")
console.log("Task 2")
console.log("Task 3")
console.log("Task 4")

// Problem in Synchronous Javascript

console.log("Task 1")
function task(){
   for(let i=0;i<10000;i++){
     console.log("Task 2")
   }
}
task()
// Now heres the problem, the other task will not load unless the second task is completed (we can think the second task as a error or internet problem in real-life scenario)
console.log("Task 3")
console.log("Task 4")



// Asynchronous Javascript is the solution
// Example

function task1(){
    console.log("task 1")
}
function task2(){
    setTimeout(()=>{
        console.log("task 2")
    }, 3000)  
}
// Here it works in a asynchronous way where due to setTimeout the 2bd task appears after 3 sec while the other task is completed processing....this is very important for user experience
function task3(){
    console.log("task 3")
}
function task4(){
    console.log("task 4")
}
task1()
task2()
task3()
task4()


// fetch("https://jsonplaceholder.typicode.com/users") 
// console.log(fetch("https://jsonplaceholder.typicode.com/users"))

// fetch("https://jsonplaceholder.typicode.com/users")
// .then((res)=>console.log(res))

fetch("https://jsonplaceholder.typicode.com/users/1")
.then((res)=>res.json())
.then((data)=>console.log(data))