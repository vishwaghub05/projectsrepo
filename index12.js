let buttons = document.querySelectorAll(".myButtons");

//console.log(buttons);

/*buttons.forEach(button =>{
    button.classList.add("enabled");
});

buttons.forEach(button =>{
    button.addEventListener("mouseover",event =>{
        event.target.classList.toggle("hover");
    })
});
buttons.forEach(button=>{
    button.addEventListener("mouseout",event=>{
        event.target.classList.toggle("hover");
    });
});

buttons.forEach(button => {
    button.addEventListener("click",event=>{
        if(event.target.classList.contains("disabled")){
            event.target.textContent +="💔";
        }
        else{
            event.target.classList.replace("enabled","disabled");
        }
    });
});*/

/*buttons.forEach(button =>{
    button.addEventListener("click", event =>{
        event.target.classList.remove("enabled");
    });
});*/

const newButton = document.createElement("button");
newButton.textContent = "Button5";
newButton.classList = "myButtons";
document.body.appendChild(newButton);

buttons = document.querySelectorAll(".myButtons");
console.log(buttons);

buttons.forEach(button =>{
    button.addEventListener("click",event=>{
        event.target.remove();
        buttons = document.querySelectorAll(".myButtons");
        console.log(buttons);
    })
})
