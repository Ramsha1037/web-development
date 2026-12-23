
let cards = []
let msg = ""
let sum = 0
let isalive = false
let hasblackjack = false
let messsageEl = document.getElementById("message")
let sumEl = document.getElementById("sum")
let cardsEl = document.getElementById("cards")
let playerEl = document.getElementById("player")

let player = {name: "Ramsha" , chips: 145}
playerEl.textContent =  player.name + ": $" + player.chips
function startgame()
{
    let firstcard = getrandomcard()
    let secondcard = getrandomcard()
    
    cards = [firstcard , secondcard]
    sum = firstcard + secondcard
    isalive = true
    rendergame()
}

function rendergame()
{
    if(sum <21)
    {
    msg = "do u want to draw a new card"
    }   
    else if(sum ==21)
    {
        msg =" you have got blackjack"
        hasblackjack =true
    }
    else{
        msg ="out of game"
        isalive = false
    }
    messsageEl.textContent = msg
    sumEl.innerText =  "Sum: " + sum
    cardsEl.textContent = "Cards: " 
    for(let i=0; i<cards.length ; i+=1)
    {
        cardsEl.textContent +=  cards[i] + "  " 
    }
}  
function newcard()
{
    if(isalive && hasblackjack === false )
    {
        let card = getrandomcard();
        sum += card
        cards.push(card)
        rendergame()
    }
    

}

function getrandomcard()
{
    let random = Math.floor(Math.random() * 13) + 1
    if(random === 1)
        return 11
    else if(random > 10)
        return 10
    else
        return random
}