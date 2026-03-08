/*const names = `["Walter White", "Jesse Pinkman", "Hank", "Mike", "Gustavo"]`;
const person = `{
    "name": "Walter White",
    "age": 52, 
    "isEmployed": true,
    "hobbies":["Meth Cooking", "professor","Husband","DangerMan"]
}`;

const people = `[{"name": "Walter White", "age": 52, "isEmployed": true },
{"name": "Jesse Pinkman", "age": 28, "isEmployed":false},
{"name": "Hank", "age": 40, "isEmployed": true},
{"name": "Mike", "age": 64, "isEmployed": true},
{"name": "Gustavo", "age": 43, "isEmployed": true}]`;

const parsedData = JSON.parse(people);
console.log(people);*/

fetch("person.json")
.then(response => response.json())
.then(values => values.forEach(value => console.log(value)));
