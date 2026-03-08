const display = document.getElementById("display");

function appendtoDisplay(input){
    display.value = (display.value) + input;
}

function calculate(){
    try{
    display.value = eval(display.value);
    }
    catch(error){
        display.value = "Syntax Error";
    }

}
function clearDisplay(){
    display.value = "";
}