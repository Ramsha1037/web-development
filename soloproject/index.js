let counth =0
let countg =0

let home = document.getElementById("hcount")
let guest = document.getElementById("gcount")

function plus1()
{
    counth +=1;
    home.innerText = counth;
}
function plus2()
{
    counth +=2;
    home.innerText = counth;
}
function plus3()
{
    counth +=3;
    home.innerText = counth;
}
function p1()
{
    countg +=1;
    guest.innerText = countg;
}
function p2()
{
    countg +=2;
    guest.innerText = countg;
}
function p3()
{
    countg +=3;
    guest.innerText = countg;
}
