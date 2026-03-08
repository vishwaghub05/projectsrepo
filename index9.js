const myBox = document.getElementById("myBox");
const Clickthis = document.getElementById("Clickthis");

Clickthis.addEventListener("click",event => {
    myBox.style.backgroundColor = "green";
    myBox.textContent ="Heisenberg 🕵️‍♂️💠💠💠"
});

Clickthis.addEventListener("mouseover", event => {
    myBox.style.backgroundColor = "red"
    myBox.textContent ="I'm the danger 💀"
});
Clickthis.addEventListener("mouseout", event =>{
    myBox.style.backgroundColor="yellow";
    myBox.textContent = "Walter White 🤓";
});