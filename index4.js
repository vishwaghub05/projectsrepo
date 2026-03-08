/* CONSTRUCTOR

function bikes(make, model, color, year){
    this.make = make;
    this.model = model;
    this.color = color;
    this.year = year;
    this.drive = function(){console.log(`You are driving ${this.model}`);}

}

const car1 = new bikes("tvs", "jupiter", "gold", 2018);
const car2 = new bikes("bajaj", "pulsar", "blue", 2022);

console.log(car1.model);
console.log(car1.make);
console.log(car1.color);
console.log(car1.year);

console.log(car2.model);
console.log(car2.make);
console.log(car2.color);
console.log(car2.year);

car1.drive()
car2.drive();*/


/* CLASS
class bikes{
    constructor(make, model){
        this.make = make;
        this.model = model;
    }
    display(){
        console.log(`My fav bike is ${this.model}`);
    }
}
const bike1 = new bikes("bajaj","ns200");
const bike2 = new bikes("ktm","duke");
const bike3 = new bikes("tvs","apache");

console.log(bike1.make);
console.log(bike1.model);
console.log(bike2.make);
console.log(bike2.model);
console.log(bike3.make);
console.log(bike3.model);

bike1.display();
bike2.display();
bike3.display();*/


/* STATIC KEYWORD

class User{
    static UserCount = 0;
    constructor(username){
        this.username = username;
        User.UserCount++;
    }
    static getUserCount(){
        console.log(`There are ${User.UserCount} users online`);
    }
    sayHello(){
        console.log(`Hey there! Im ${this.username}`);
    }
}

const user1 = new User("WalterWhite");
const user2 = new User("Jesse Pinkman");
const user3 = new User("Hank");

User.getUserCount();
user1.sayHello();
user2.sayHello();
user3.sayHello();*/

/* SUPER

class Cars{
    constructor(make,model){
        this.make = make;
        this.model = model;
    }
    run(speed){
        console.log(`The ${this.model} is running at ${speed}mph`);
    }
}

class Car1 extends Cars{
    constructor(make,model,runSpeed){
        super(make,model);
        this.runSpeed = runSpeed;
    }
    state(){
        console.log("Calling the run the method in the parent class using super");
        super.run(this.runSpeed);
    }
}
class Car2 extends Cars{
    constructor(make,model,runSpeed){
        super(make,model);
        this.runSpeed = runSpeed;
    }
    state(){
        console.log("Calling the run the method in the parent class using super");
        super.run(this.runSpeed);
    }
}

const carobj1 = new Car1("alto","k10",25);
const carobj2 = new Car1("ferrari","hey",250);
const carobj3 = new Car1("benz","oho",300);

console.log(carobj1.make);
console.log(carobj2.make);
console.log(carobj3.make);

console.log(carobj1.make);
console.log(carobj2.model);
console.log(carobj3.model);

carobj1.state();
carobj2.state();
carobj3.state();*/


/*  SETTERS AND GETTERS

class GettersandSetters{
    constructor(firstName,lastName,age){
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }

    set firstName(newFirstName){
        if(typeof newFirstName === "string" && newFirstName.length > 0){
            this._firstName = newFirstName;
        }
        else{
            console.error("First name must be a non empty string");
        }
    }
    set lastName(newLastName){
        if(typeof newLastName === "string" && newLastName.length > 0){
            this._lastName = newLastName;
        }
        else{
            console.error("Last name must be a non empty string");
        }
    }
    set age(newAge){
        if(typeof newAge === "number" && newAge >=0){
            this._age = newAge;
        }
        else{
            console.error("Age must be non - negative number");
        }
    }

    get firstName(){
        return this._firstName;
    }
    get lastName(){
        return this._lastName;
    }
    get fullName(){
        return this._firstName + " " + this._lastName
    }
    get age(){
        return this._age;
    }
}

const obj1 = new GettersandSetters("orange","pie",35);
console.log(obj1.firstName);
console.log(obj1.lastName);
console.log(obj1.fullName);
console.log(obj1.age);*/


/*//swap of variables and their values

let a = 5;
let b = 10;
[a,b] = [b,a];
console.log(a);
console.log(b);


//array 

const fruits =["apple","banana","orange","pineappple","guava"];
[fruits[0], fruits[4]] = [fruits[4],fruits[0]];
console.log(fruits);


//array elements to variables using ...rest paramaters
const[firstFruit,secondFruit,thirdFruit,...restFruits] = fruits;
console.log(firstFruit);
console.log(secondFruit);
console.log(thirdFruit);
console.log(restFruits);*/

/*//extract values from objects and functions

function display({firstName,lastName,age,job ="unemployed"}){
    console.log(`name: ${firstName} ${lastName}`);
    console.log(`age: ${age}`);
    console.log(`job: ${job}`);
}

const person1 = {
    firstName: "Walter",
    lastName: "White",
    age: 52,
    job: "meth",

}
const person2 = {
    firstName: "Jesse",
    lastName: "Pink",
    age: 22,

}

display(person2);*/


/*// array of objects
const nums =[   {name:"five",value:25},
                {name:"ten",value:10},
                {name:"fifteen", value:15}];

const maxValue = nums.reduce((previousValue, nextValue) =>
                                nextValue.value > previousValue.value ? 
                                nextValue : previousValue );

                                console.log(maxValue.value);*/


/* shuffle of array

const cards =['A',2,3,4,5,6,7,8,9,10,'J','K','Q'];

shuffleCards(cards);
console.log(cards);

function shuffleCards(array){
    for(let i =array.length - 1; i>0; i--){
        const random = Math.floor(Math.random() * (i+1));
        console.log(random);
        [array[i],array[random]] = [array[random],array[i]];
    }
}*/


/* CLOSURE

function createGame(){
    let score =0;

    function increaseScore(points){
        score = score + points;
        console.log(`+${points}pts`);
    }
    function decreaseScore(points1){
        score = score - points1;
        console.log(`-${points1}pts`);
    }
    function getScore(){
        return score;
    }
    return {increaseScore, decreaseScore, getScore};
}

const obj1 = createGame();
obj1.increaseScore(5);
obj1.increaseScore(5);
obj1.increaseScore(5);
obj1.decreaseScore(5);
console.log(`Final score is ${obj1.getScore()}`);*/

/* SETTIMEOUT

let timeoutId;
document.getElementById("startButton").onclick = function (){
    timeoutId = setTimeout(()=> window.alert("Hellow"),3000);
    console.log("Started");
}
document.getElementById("clearButton").onclick = function (){
    clearTimeout(timeoutId);
    console.log("CLEARED");
}*/









    
    








