const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try{
        const expression = display.value.replace(/[x]/g, "*");
        display.value = Function(`"use strict"; return (${expression})`)();
    }
    catch(error){
        display.value("Error");
    }

}

function deleteLast() {
    display.value = display.value.slice(0,-1);
}