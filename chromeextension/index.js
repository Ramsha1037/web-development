
const inputEl = document.getElementById("input")
const savebtn = document.getElementById("save")
const ulEl = document.getElementById("ul-el")
const deletebtn = document.getElementById("delete")
let myleads = []

const leadsfromlocalstorage = JSON.parse(localStorage.getItem("myleads"))
if (leadsfromlocalstorage) {
    myleads = leadsfromlocalstorage
    renderLead()
}

savebtn.addEventListener("click", function() {
    myleads.push(inputEl.value)
    localStorage.setItem("myleads", JSON.stringify(myleads))
    renderLead()
    inputEl.value = ""
})

deletebtn.addEventListener("dblclick",function()
{
    localStorage.removeItem("myleads")
    myleads = []
    ulEl.innerHTML = ""
})

function renderLead() {
    let listItems = ""
    for (let i = 0; i < myleads.length; i++) {
        listItems += `
        <li>
            <a target='_blank' href='${myleads[i]}'>
                ${myleads[i]}
            </a>
        </li>`
    }
    ulEl.innerHTML = listItems
}