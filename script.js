let display = document.getElementById('display');
const historyPanel = document.getElementById("historyPanel");
const historyList = document.getElementById("historyList");

let history = JSON.parse(localStorage.getItem("calcHistory")) || [];
renderHistory();


function appendNumber(num) {
  display.value += num;
}

function appendOperator(op) {
  if (display.value === "") return;
  let lastChar = display.value.slice(-1);
  if ("+-*/".includes(lastChar)) return; 
  display.value += op;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  try {
    const expression = display.value;
    const result = eval(expression);

    history.push(`${expression} = ${result}`);
    localStorage.setItem("calcHistory", JSON.stringify(history));

    display.value = result;
    renderHistory();
  } catch {
    display.value = "Error";
  }
}
function toggleHistory() {
  historyPanel.classList.toggle("show");
}


function renderHistory() {
  historyList.innerHTML = "";
  history.slice().reverse().forEach(item => {
    const div = document.createElement("div");
    div.className = "history-item";
    div.textContent = item;
    div.onclick = () => {
  display.value = item.split("=")[1].trim(); // show RESULT
  toggleHistory(); // close panel
};

    historyList.appendChild(div);
  });
}

function clearHistory() {
  history = [];
  localStorage.removeItem("calcHistory");
  renderHistory();
}
historyPanel.addEventListener("click", (e) => {
  if (e.target === historyPanel) toggleHistory();
});


