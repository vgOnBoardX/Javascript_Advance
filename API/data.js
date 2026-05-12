async function loadData(){
    await fetch("https://jsonplaceholder.typicode.com/users")
    .then((res)=>res.json())
    .then(data=>{
        console.log(data)
        const list = document.getElementById("userId")
    data.forEach((user)=>{
        const li = document.createElement("li")
        li.textContent = `${user.name} - ${user.email}`
        list.appendChild(li)
    })
    
    })
    
}
loadData()