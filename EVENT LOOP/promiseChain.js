function stepOne(){
    return new Promise(resolve=>{
        setTimeout(()=>{
            console.log("Step One Done");
            resolve("Data From Step One");
        }, 1000)
    })
}
function stepTwo(){
    return new Promise(resolve => {
        console.log("Step two Done");
            resolve("Data From Step two");
    }, 1000)
}
stepOne().then(stepTwo).then((result)=>{
    console.log("Final results: ", result);
})