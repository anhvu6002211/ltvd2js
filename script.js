let display = document.getElementById("display");
let current = "";

function appendChar(char) {
  if (current === "0") current = "";
  current += char;
  display.innerText = current;
}

function clearDisplay() {
  current = "";
  display.innerText = "0";
}

function deleteChar() {
  current = current.slice(0, -1);
  display.innerText = current || "0";
}

function calculate() {
  try {
    current = eval(current.replace('÷', '/').replace('×', '*'));
    display.innerText = current;
  } catch (e) {
    display.innerText = "Error";
    current = "";
  }
}
