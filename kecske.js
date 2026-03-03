let allat = document.querySelectorAll("img")
let csonak = document.querySelector("csonak")
console.log(allat)
allat[0].addEventListener("mouseover", border)
allat[1].addEventListener("mouseover", border)
allat[2].addEventListener("mouseover", border)
allat[0].addEventListener("mouseout", borderRemove)
allat[1].addEventListener("mouseout", borderRemove)
allat[2].addEventListener("mouseout", borderRemove)
allat[0].addEventListener("click", be)
allat[1].addEventListener("click", be)
allat[2].addEventListener("click", be)

function border(event){
    event.target.classList.add("border")
    console.log("bármi")
}

function borderRemove(event){
    event.target.classList.remove("border")
    console.log("bármi")
}
function be(event){
    event.target.classList.add("be")
    console.log("bármi")
}