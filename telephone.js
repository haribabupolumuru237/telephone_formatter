function formatphonemumber(number){
    number = number.replace(/\D/g,"")

    if(number.length !== 10){
        return ""
    }
    return `+(${number.slice(0, 3)}) ${number.slice(3, 6)}-${number.slice(6)}`
}

const input = document.getElementById("phonetext")
const output = document.getElementById("formatted")

input.addEventListener("input",() => {
    output.textContent= formatphonemumber(input.value)
})