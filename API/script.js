async function my_data(){
    try{
        const data = await fetch("https://jsonplaceholder.typicode.com/users/1")
        const res = await data.json()
        console.log(res)
    }catch(error){
        console.log("Something Went Wrong")
    }
   
}
my_data()




