let input;
let input2;
let result = 0;
let operator = "";
let inputField = document.getElementById("inputField"); 

function num(value){
    inputField.value += value
}

function op(op){
    inputField.value += op;
    operator = op;
}

function sum(){
    [input, input2] = inputField.value.split(operator);
    input = Number(input);
    input2 = Number(input2);

    if(operator === "+"){
        result = input + input2;
    } else if(operator === "-"){
        result = input - input2;
    } else if(operator === "*"){
        result = input * input2;
    } else if(operator === "/"){
        result = input / input2;
        if(input2 === 0){
            result = "Error: Division by zero";
        }
    } else {
        result = "Error";
    }
    inputField.value = result;
}

console.log("Hello World");