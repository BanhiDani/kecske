let allat = document.querySelectorAll("img")
let csonak = document.getElementById("csonak")
let jobb = document.getElementById("jnyil")
let bal = document.getElementById("bnyil")
let csonakPozicio = csonak.getBoundingClientRect()
console.log(allat)
allat[0].addEventListener("mouseover", border)
allat[1].addEventListener("mouseover", border)
allat[2].addEventListener("mouseover", border)
allat[0].addEventListener("mouseout", borderRemove)
allat[1].addEventListener("mouseout", borderRemove)
allat[2].addEventListener("mouseout", borderRemove)
jobb.addEventListener("click", function csonakJobbra(){
    let elozoPoz = csonakPozicio;
    csonak.style.backgroundPosition = "right";
    csonakPozicio = csonak.getBoundingClientRect()
})

bal.addEventListener("click", function csonakJobbra(){
    csonak.style.backgroundPosition = "left";
})

allat[0].addEventListener("click", be)
allat[1].addEventListener("click", be)
allat[2].addEventListener("click", be)

function border(event){
    event.target.classList.add("border")
}

function borderRemove(event){
    event.target.classList.remove("border")
}
function be(event){
    let src = event.target.src
    event.target.innerHTML = ""
    csonak.innerHTML = `<img src="${src}" alt="kecske" />`
    console.log(event.target.src)
}