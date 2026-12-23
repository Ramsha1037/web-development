let count =0

let countEl = document.getElementById("count")

let saveEl = document.getElementById("saveEl")
function increment()
{
    count = count+1;
    countEl.innerText = count
}
function save()
{
    let countStr = count + "-"
    saveEl.innerText += countStr
    count =0
    countEl.innerText =0
}