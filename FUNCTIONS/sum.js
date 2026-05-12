const myData = [2,3,4,5,6]
function powerNum(x){
    const result = []
    for(let i=0; i<x.length;i++){
        result.push(x[i]*2);
    }
    return result
}
const output = powerNum(myData)
console.log(output)
