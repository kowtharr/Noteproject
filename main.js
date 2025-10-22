const button = document.querySelector("#button")
const model = document.querySelector("#model")
const closeBtn = document.querySelector("#closeBtn")



const noteprant = document.querySelector("#noteprant")
const Btnsave = document.querySelector("#Btnsave")
const Title = document.querySelector("#Title")
const description = document.querySelector("#description")


button.addEventListener("click" , function(){
    model.style.display = "block"
})
closeBtn.addEventListener("click" , function(){
    model.style.display = "none"
})

Btnsave.addEventListener("click" , function(){
    if(Title.value != "" && description.value != ""){
        const newDiv = document.createElement ("Div")
        newDiv.innerHTML = Title.value
        noteprant.appendChild(newDiv)
        newDiv.style.backgroundColor ="blue"
        newDiv.style.padding ="15px"
        newDiv.style.color ="white"
        model.style.display = "none"
        
    }
})
Btnsave.addEventListener("click" , function(){
    if(Title.value != "" && description.value != ""){
        const newDiv = document.createElement ("Div")
        newDiv.innerHTML = Title.value
        noteprant.appendChild(newDiv)
        newDiv.style.backgroundColor ="blue"
        newDiv.style.padding ="15px"
        newDiv.style.color ="white"
        model.style.display = "none"
        
    }
})
Btnsave.addEventListener("click" , function(){
    if(Title.value != "" && description.value != ""){
        const newDiv = document.createElement ("Div")
        newDiv.innerHTML = Title.value
        newDiv.innerHTML +=`<br>${description.value}`
        noteprant.appendChild(newDiv)
        newDiv.style.backgroundColor ="blue"
        newDiv.style.padding ="15px"
        newDiv.style.color ="white"
        model.style.display = "none"
        
    }
})
// Btnsave.addEventListener("click" , function(){
//     if(description.value != ""){
//         const newDiv = document.createElement ("Div")
//         newDiv.innerHTML = description.value
//         noteprant.appendChild(newDiv)
//         newDiv.style.backgroundColor ="blue"
//         newDiv.style.padding ="15px"
//         newDiv.style.color ="white"
//         model.style.display = "none"
        
//     }
// })
