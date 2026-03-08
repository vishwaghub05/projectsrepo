/* document.getElementById
const username = "";
const userName = document.getElementById("welcome-msg");

userName.textContent += username === "" ? " "+`Guest` : " " + username;

userName.style.backgroundColor ="yellow";
console.dir(document);*/

/* document.getElementsByClassName

const veggies = document.getElementsByClassName("veggies");
//veggies[0].style.backgroundColor ="red";
//veggies[1].style.backgroundColor ="brown";
//veggies[2].style.backgroundColor ="violet";

//for(let veggie of veggies ){
//veggie.style.backgroundColor ="red"}

Array.from(veggies).forEach(veg => veg.style.backgroundColor="grey");*/


/* document.getElementsByTagName
const h4Elements = document.getElementsByTagName("h4");
const olList = document.getElementsByTagName("ol");
const ulList = document.getElementsByTagName("li");
Array.from(h4Elements).forEach(h4Element =>{
    h4Element.style.backgroundColor ="magenta";
}
)
Array.from(olList).forEach(li =>{
    li.style.backgroundColor ="lightpink";
})
Array.from(ulList).forEach(li => {
    li.style.backgroundColor ="lightpink";
})*/

/* document.querySelector - first element or null
const element = document.querySelector("li");
element.style.backgroundColor ="red";*/


/* document.querySelectorAll()

const elements = document.querySelectorAll("ol");

elements.forEach(element => {
    element.style.backgroundColor = "pink";
})*/







