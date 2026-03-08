

/*    RANDOM PASSWORD GENERATOR


 function generatePassword(length, includesLowerCase, includesUpperCase, includesSymbols, includesNumbers){
    const LowerCase ="abcdefghijklmopqrstuvwxyz";
    const UpperCase ="ABCDEFGHIJKLMNOPQRSTUWXYZ";
    const Symbols ="!@#$%^&*+_~";
    const Numbers ="0123456789";
    let allowedChars ="";
    let password ="";
    
    allowedChars = allowedChars + (includesLowerCase ? LowerCase : "");
    allowedChars = allowedChars + (includesUpperCase ? UpperCase : "");
    allowedChars = allowedChars + (includesSymbols ? Symbols : "");
    allowedChars = allowedChars + (includesNumbers ? Numbers : "");

    if(length <=0){
        return `(password must contains at least 15 characters)`
    }
    if(allowedChars.length === 0){
        return`(please at least select 1 of combinations)`
    }

    for(let i=0; i<length; i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        console.log(randomIndex);
       password = password + allowedChars[randomIndex];
       
    }
    
    return password;
}

const passwordLength = 10;
const includesLowerCase = true;
const includesUpperCase = false;
const includesSymbols = false;
const includesNumbers = false;

const password = generatePassword(passwordLength, includesLowerCase, includesUpperCase, includesSymbols, includesNumbers);
console.log(`Generated password is: ${password}`); */


/* USE OF CALLBACK

multi(displayContent, 1, 5)


function multi(calldei,a,b){
    let result = a*b;
    calldei(result);

}
function displayContent(result){
    document.getElementById("myH1").textContent = `hey hey ${result}`;
}*/


/* USE OF FOR EACH()

let names = ["dhoni", "raina", "jadeja", "bravo"];

names.forEach(capitalize);
names.forEach(display);

console.log(names);

function capitalize(name, index, list){

    list[index] = name.charAt(0).toUpperCase() + name.slice(1);
}
function display(name){
    console.log(name);
}*/


/*  USE OF MAP()

const dates = ["2023/5/28", "2023/2/5", "2023/5/20"];

const formattedDates = dates.map(formatDate);
console.log(formattedDates);

function formatDate(date){
    const [year, month, day] = date.split("/");
    return `${day}.${month}.${year}`;
}*/

/* USE OF REDUCE ()

 
const prices =[10,20,30,40,50,60];

const total = prices.reduce(sum);

console.log(`₹${total}`);

function sum(accumulator,element){
    return accumulator + element;
}*/

/*   USE OF => 
const numbers = [1,2,3,4,5];
//filter
const total1 = numbers.filter((element) => element%2 === 0);
console.log(total1);
//reduce
const total2 = numbers.reduce((accumulator, element) => accumulator + element);
console.log(total2);
//map
const total = numbers.map((numbers) => numbers * 2);
console.log(total);
*/

/*  JAVASCRIPT OBJECTS and THIS KEYWORD
const person1 ={
    firstName: "Walter",
    lastName: "White",
    age: 52,
    isEmployed: true,
    sayMyName: () => console.log("Heisenberg"),
    reply: () => console.log("You are god damn right!"),
}
const person2 = {
    firstName: "Jesse",
    lastName: "Pinkman",
    age: 28,
    isEmployed: true,
    famousQuote: function(){console.log(`says ${this.firstName} Oh yes come on buddy!`)},
    famousQuoteOld: function(){console.log(`says Mr.${this.lastName} Yes Beyotch`)}, 
}
console.log(person1.firstName);
console.log(person1.lastName);
console.log(person1.age);
console.log(person1.isEmployed);
person1.sayMyName();
person1.reply();

console.log(person2.firstName);
console.log(person2.lastName);
console.log(person2.age);
console.log(person2.isEmployed);
person2.famousQuote();
person2.famousQuoteOld();*/
