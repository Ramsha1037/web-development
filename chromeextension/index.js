


const inputEl = document.getElementById("input")
const savebtn = document.getElementById("save")

const ulEl = document.getElementById("ul-el")

let myleads = []
savebtn.addEventListener("click",function()
{
    myleads.push(inputEl.value)
    renderLead()
    inputEl.value = "";
})

function renderLead() {
    let listItem = `
    <li>
        <a target = '_blank' href= '${inputEl.value}'>
        ${inputEl.value}
        </a>
    </li>`
    ulEl.innerHTML += listItem
}