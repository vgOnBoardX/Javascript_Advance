// Event loop

console.log("Start");
setTimeout(() => {
    console.log("TimeOut"); //macro-task
}, 0);
Promise.resolve().then(()=>{
    console.log("Promise Resolved"); //micro-task
})
console.log("End");

