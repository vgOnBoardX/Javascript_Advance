const urls = ["https://jsonplaceholder.typicode.com/posts/1","https://jsonplaceholder.typicode.com/posts/2", "https://jsonplaceholder.typicode.com/posts/3"];
Promise.all(urls.map((url)=>{
    fetch(url).then((res)=>{
          res.json();
    })
})).then((results)=>{
        console.log("Results: ", results)
    }).catch((error)=>{
        console.log("Error occurred", error)
    })


