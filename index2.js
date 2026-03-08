/*  SPREAD OPERATOR


function add(...numbers){
    let sum = 0;
    for(let number of numbers){
        sum = sum + number
    }
    return sum;
}
const num = add(1,2,3,4,5);
console.log(num);*/

/*  SPREAD AND REST
function combineStrings(...strings){
    return strings.join("⏲️");
}
const fullName = combineStrings("Mr.","Vishwa","Walter");
console.log(fullName);*/

/* DICE PROGRAM

function diceRoll(){
    const numofDice = document.getElementById("numofDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    const values =[];
    const images = [];

    for(let i = 0; i<numofDice; i++){
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        images.push(`<img src="images/Dice${value}.png" alt="Dice ${value}">`);
    }
    diceResult.textContent =`Dice: ${values.join(' | ')}`;
    diceImages.innerHTML = images.join(' | ');
}*/