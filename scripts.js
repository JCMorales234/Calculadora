const screen = document.getElementById("screen");

const buttons = document.querySelectorAll(".grid-item");

let first_number = 0;
let second_number = 0;
let operator = "";
let result = null;

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const button_value = button.innerText;

    if (screen.innerText === "0") {
      screen.innerText = button_value;
    } else {
      screen.innerText += button_value;
    }

    if (button.id === "clear") {
      screen.innerText = "0";
      result = null;
    }

    if (button.id === "delete") {
      if (screen.innerText.length <= 4 || screen.innerText === "Error!") {
        screen.innerText = "0";
      } else {
        screen.innerText = screen.innerText.slice(0, -4);
      }
      return result = null; ;
    }

    if (button.id === "sum") {
      first_number = parseInt(screen.innerText);
      operator = "+";
      screen.innerText = "0";
    }

     if (button.id === "subtract") {
      first_number = parseInt(screen.innerText);
      operator = "-";
      screen.innerText = "0";
    }

     if (button.id === "multiply") {
      first_number = parseInt(screen.innerText);
      operator = "*";
      screen.innerText = "0";
    }

     if (button.id === "divide") {
      first_number = parseInt(screen.innerText);
      operator = "/";
      screen.innerText = "0";
    }

    if (button.id === "equal" && operator === "+") {
      second_number = parseFloat(screen.innerText);
      result = first_number + second_number;
      screen.innerText = result;
    }

    if (button.id === "equal" && operator === "-") {
      second_number = parseFloat(screen.innerText);
      result = first_number - second_number;
      screen.innerText = result;
    }

    if (button.id === "equal" && operator === "*") {
      second_number = parseFloat(screen.innerText);
      result = first_number * second_number;
      screen.innerText = result;
    }

    if (button.id === "equal" && operator === "/") {
      second_number = parseFloat(screen.innerText);
      result = first_number / second_number;
      screen.innerText = result;
    }

    if  (result != null){
      screen.innerText = result
    }

    if(screen.innerText === "NaN"){
      alert("Sucedio un error");
      screen.innerText = 0;
    }

   
  });
});
