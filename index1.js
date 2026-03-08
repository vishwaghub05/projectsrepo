/* RADIO BUTTON AND CHECK BOX

const myCheckbox = document.getElementById("myCheckbox");
const visaBtn = document.getElementById("visaBtn");
const mastercardBtn = document.getElementById("mastercardBtn");
const upiBtn = document.getElementById("upiBtn");
const mySubmit = document.getElementById("mySubmit");
const menuResult = document.getElementById("menuResult");
const paymentResult = document.getElementById("paymentResult");

mySubmit.onclick = function(){
    if(myCheckbox.checked){
        menuResult.textContent = `You have checked the menu`;
    }
    else{
        menuResult.textContent = `You haven't checked the menu`;
    }
    if(visaBtn.checked){
        paymentResult.textContent = `You have chosen the visa option`;
    }
    else if(mastercardBtn.checked){
        paymentResult.textContent = `You have chosen the mastercard option`;
    }
    else if(upiBtn.checked){
        paymentResult.textContent = `You have chosen to pay with UPI`;

    }
    else{
        paymentResult.textContent =`You must choose any payment mode`;
    }      
}*/

/* USERNAME 
let username = window.prompt("Enter your username: ");
username = username.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLowerCase().replaceAll(" ","");
console.log(username);*/

/* RANDOM NUMBER GENERATOR
const minNum = 1;
const maxNum = 50;
const answer = Math.floor(Math.random() * maxNum - minNum + 1) + minNum;

let attempts = 0;
let guess;
let running = true;

while(running){
    guess = window.prompt(`Enter your guess ${minNum} - ${maxNum} : `);
    guess = Number(guess);
    if(isNaN(guess)){
        window.alert("Enter a valid number");
    }
    else if(guess < minNum || guess > maxNum){
        window.alert("Enter a valid number");
    }
    else{
        attempts++;
        if(guess < answer){
            window.alert("TOO LOW");
        }
        else if(guess > answer){
            window.alert("TOO HIGH");
        }
        else{
            window.alert(`CONGRATULATIONS! The answer is ${answer}. It took you ${attempts} attempts`);
            running = false;
        }
    }
    

}*/

/* TEMPERATURE CONVERTER
const textBox = document.getElementById("textBox");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");
let temp;
function convert(){
    if(toFahrenheit.checked){
            temp = Number(textBox.value);
            temp = (temp * 9/5) + 32;
            result.textContent = temp.toFixed(1) + "°F";
    }
    else if(toCelsius.checked){
            temp = Number(textBox.value);
            temp = 5/9 * (temp - 32);
            result.textContent = temp.toFixed(1) + "°C";
    }
    else{
        result.textContent ="Select a  unit";
    }
}*/

/* SPREAD OPERATOR
let myName = "Vishwa Vijayakumar";
let letters = [...myName];
console.log(myName);*/

