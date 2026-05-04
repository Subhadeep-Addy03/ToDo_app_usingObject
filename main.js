const input = document.querySelector("input")
const addbtn = document.querySelector(".btn")
const output = document.querySelector(".output")
let toDo = []

function check(toDo,inputVal){
    if(inputVal ==="") return false
    for(let i=0;i<toDo.length;i++){
        if(toDo[i].title === inputVal){
            alert("Task Already Exist")
            return false
        }
    }
    return true
}

function toDoDone(i){
    toDo[i].completed = !toDo[i].completed
    console.log(toDo)
    display()

}

function toDoDel(i){
    console.log(i)
    toDo.splice(i,1)
    console.log(toDo)
    display()

}

function display(){
    output.innerHTML = ""
        for(let i = 0;i<toDo.length;i++){
    
            const toDoDiv = document.createElement("div")
            const titleSpan = document.createElement("span")
            titleSpan.textContent = `${toDo[i].title}`
            titleSpan.setAttribute("class",`${toDo[i].completed ? "line" :""}`)

            const buttonSpan = document.createElement("span")

            const DoneButton = document.createElement("button")
            DoneButton.textContent = "Done"
            DoneButton.setAttribute("onclick",`toDoDone(${i})`)

            const DelButton = document.createElement("button")
            DelButton.textContent = "Del"
            DelButton.setAttribute("onclick",`toDoDel(${i})`)

            buttonSpan.appendChild(DoneButton)
            buttonSpan.appendChild(DelButton)

            output.appendChild(toDoDiv)
            toDoDiv.appendChild(titleSpan)
            toDoDiv.appendChild(buttonSpan)
        }

}

function add() {
    const inputVal = input.value.trim()
    if(check(toDo,inputVal)){
        toDo.push({
            title : inputVal,
            completed : false
        })
        console.log(toDo)
        display()
    }
    input.value = ""
}

addbtn.addEventListener("click", add)
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") add()
})