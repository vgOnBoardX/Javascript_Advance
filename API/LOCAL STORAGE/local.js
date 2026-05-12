const student = {id:1, names:"vashkar", course:"WebDev"}
localStorage.setItem("studentData", JSON.stringify(student))
const data = localStorage.getItem("studentData")
console.log(JSON.parse(data))

const userData = JSON.parse(localStorage.getItem("studentData"))
const outputDiv = document.getElementById("user")
outputDiv.textContent = `${userData.id} -- ${userData.names} -- ${userData.course}`
localStorage.clear(student)