const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".btn")

let current = "";
let operator = "";
let previous = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;
    if(!isNaN(value) || value === ".") {
      current += value;
      display.textContent = current
    }

    if(value === "AC") {
      current = "";
      previous = "";
      operator = "";
      display.textContent = "0";
    }

    if(["+", "-", "*", "/", "%"].includes(value)){
      operator = value;
      previous = current;
      current = "";
       display.textContent = (value);
    }

    if(value === "=") {
      let result;
      const prev = parseFloat(previous);
      const curr = parseFloat(current);

      if(operator === "+") result = prev + curr;
      if(operator === "-") result = prev - curr;
      if(operator === "*") result = prev * curr;
      if(operator === "/") result = prev / curr;
      if(operator === "%") result = prev * 0.01;

    display.textContent = result;
    current = result.toString();
    operator = ""

    }
  });
});