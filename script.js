function runDemo(){

const steps = document.querySelectorAll(".step")

steps.forEach(step=>{
step.classList.remove("active")
})


steps.forEach((step,i)=>{

setTimeout(()=>{

step.classList.add("active")

}, i*900)

})

}