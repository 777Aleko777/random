let inp = document.querySelector(".inp1")
let check = document.querySelector(".btn1")

let randomNumber = Math.floor(Math.random() * 100) + 1;
console.log(randomNumber);

check.addEventListener('click', () =>{
    let num  = Number(inp.value)
    if(num > randomNumber){
        alert("metia")
    }else if(num<randomNumber){
        alert("naklebia")
    }else if(num === randomNumber){
        alert ("sworia")
    }
})