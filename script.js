/* ==========================================================
   SIMPLE CALCULATOR — script.js
   Beginner-friendly vanilla JavaScript.
   The code below is organized into small functions, each
   doing ONE job, and connected together using event listeners.
   ========================================================== */

/* ----------------------------------------------------------
   1. GRAB THE ELEMENTS WE NEED FROM THE HTML
   ---------------------------------------------------------- */
const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const buttons = document.querySelectorAll('.btn');
const themeBtn = document.getElementById('themeBtn');
const historyBtn = document.getElementById('historyBtn');
const closeHistoryBtn = document.getElementById('closeHistoryBtn');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');
const copyBtn = document.getElementById('copyBtn');
const historyPanel = document.getElementById('historyPanel');
const historyList = document.getElementById('historyList');

/* ----------------------------------------------------------
   2. CALCULATOR STATE
   These variables remember what the calculator is "doing"
   right now, similar to how a real calculator keeps track
   of the numbers you have typed.
   ---------------------------------------------------------- */
let currentValue = '0';     // The number currently shown on the big display
let previousValue = '';     // The first number (kept on the small line above)
let operator = null;        // The chosen operator: +, -, ×, ÷
let waitingForNewValue = false; // True right after an operator/equals is pressed
let history = [];           // Stores past calculations for the History panel

/* ----------------------------------------------------------
   3. DISPLAY HELPERS
   ---------------------------------------------------------- */

// Updates what the user sees on screen
function updateDisplay() {
  resultEl.textContent = currentValue;
  resultEl.classList.remove('error');

  if (operator && previousValue !== '') {
    expressionEl.textContent = `${previousValue} ${operator}`;
  } else {
    expressionEl.textContent = '';
  }
}

// Shows an error message (for example: dividing by zero)
function showError(message) {
  resultEl.textContent = message;
  resultEl.classList.add('error');
  expressionEl.textContent = '';
  // Reset the calculator state so the user can start fresh
  currentValue = '0';
  previousValue = '';
  operator = null;
  waitingForNewValue = false;
}

/* ----------------------------------------------------------
   4. INPUT FUNCTIONS
   Each function below handles one type of button press.
   ---------------------------------------------------------- */

// Handles number buttons (0-9)
function inputDigit(digit) {
  if (waitingForNewValue) {
    currentValue = digit;
    waitingForNewValue = false;
  } else {
    // Replace the leading "0" instead of showing "05"
    currentValue = currentValue === '0' ? digit : currentValue + digit;
  }
}

// Handles the decimal point button, and prevents multiple dots (invalid input)
function inputDecimal() {
  if (waitingForNewValue) {
    currentValue = '0.';
    waitingForNewValue = false;
    return;
  }
  // Only add a dot if there isn't one already in the current number
  if (!currentValue.includes('.')) {
    currentValue += '.';
  }
}

// Handles AC (All Clear) — resets everything back to the start
function clearAll() {
  currentValue = '0';
  previousValue = '';
  operator = null;
  waitingForNewValue = false;
}

// Handles the delete (⌫) button — removes the last character
function deleteLast() {
  if (waitingForNewValue) return; // nothing to delete right after an operator
  currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : '0';
}

// Handles the % button — converts the current number into a percentage
function inputPercent() {
  const value = parseFloat(currentValue);
  if (Number.isNaN(value)) return;
  currentValue = String(value / 100);
}

// Handles pressing an operator button (+, -, ×, ÷)
function chooseOperator(nextOperator) {
  // If an operator was already chosen and the user typed a new number,
  // calculate the result first (this lets you chain calculations: 2 + 3 + 4)
  if (operator && !waitingForNewValue) {
    calculate();
  }
  previousValue = currentValue;
  operator = nextOperator;
  waitingForNewValue = true;
}

// Performs the actual math and shows the result
function calculate() {
  // Nothing to calculate if we don't have both numbers and an operator
  if (operator === null || waitingForNewValue) return;

  const first = parseFloat(previousValue);
  const second = parseFloat(currentValue);
  let result;

  switch (operator) {
    case '+':
      result = first + second;
      break;
    case '-':
      result = first - second;
      break;
    case '×':
      result = first * second;
      break;
    case '÷':
      // Prevent invalid math: division by zero
      if (second === 0) {
        showError('Cannot divide by 0');
        return;
      }
      result = first / second;
      break;
    default:
      return;
  }

  // Round tiny floating-point errors (like 0.1 + 0.2 = 0.30000000000000004)
  result = Math.round((result + Number.EPSILON) * 100000000) / 100000000;

  const expressionText = `${previousValue} ${operator} ${currentValue} =`;
  addToHistory(expressionText, result);

  currentValue = String(result);
  previousValue = '';
  operator = null;
  waitingForNewValue = true;
}

/* ----------------------------------------------------------
   5. HISTORY PANEL FUNCTIONS
   ---------------------------------------------------------- */

function addToHistory(expressionText, result) {
  history.unshift({ expressionText, result });
  if (history.length > 20) history.pop(); // keep the list from growing forever
  renderHistory();
}

function renderHistory() {
  if (history.length === 0) {
    historyList.innerHTML = '<li class="history-empty">No calculations yet.</li>';
    return;
  }
  historyList.innerHTML = history
    .map((item) => `<li><span>${item.expressionText}</span><span>${item.result}</span></li>`)
    .join('');
}

function clearHistory() {
  history = [];
  renderHistory();
}

/* ----------------------------------------------------------
   6. COPY RESULT BUTTON
   ---------------------------------------------------------- */
function copyResult() {
  navigator.clipboard.writeText(currentValue).then(() => {
    copyBtn.textContent = 'Copied!';
    setTimeout(() => {
      copyBtn.textContent = 'Copy';
    }, 1200);
  });
}

/* ----------------------------------------------------------
   7. DARK / LIGHT MODE TOGGLE
   ---------------------------------------------------------- */
function toggleTheme() {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  themeBtn.textContent = isLight ? '☀️' : '🌙';
}

/* ----------------------------------------------------------
   8. MAIN BUTTON CLICK HANDLER
   This one function figures out which button was pressed
   and calls the correct function above.
   ---------------------------------------------------------- */
function handleButtonPress(button) {
  const { value, action } = button.dataset;

  if (value !== undefined) {
    // It's a number or the decimal point
    value === '.' ? inputDecimal() : inputDigit(value);
  } else if (action) {
    switch (action) {
      case 'clear':
        clearAll();
        break;
      case 'delete':
        deleteLast();
        break;
      case 'percent':
        inputPercent();
        break;
      case 'add':
        chooseOperator('+');
        break;
      case 'subtract':
        chooseOperator('-');
        break;
      case 'multiply':
        chooseOperator('×');
        break;
      case 'divide':
        chooseOperator('÷');
        break;
      case 'equals':
        calculate();
        break;
    }
  }

  updateDisplay();
}

/* ----------------------------------------------------------
   9. EVENT LISTENERS
   Instead of writing JavaScript inside the HTML, we attach
   all our event listeners here, in one place.
   ---------------------------------------------------------- */

// Button clicks
buttons.forEach((button) => {
  button.addEventListener('click', () => handleButtonPress(button));
});

// Theme toggle
themeBtn.addEventListener('click', toggleTheme);

// History panel open/close/clear
historyBtn.addEventListener('click', () => historyPanel.classList.remove('hidden'));
closeHistoryBtn.addEventListener('click', () => historyPanel.classList.add('hidden'));
clearHistoryBtn.addEventListener('click', clearHistory);

// Copy result
copyBtn.addEventListener('click', copyResult);

// Keyboard support
document.addEventListener('keydown', (event) => {
  const { key } = event;

  if (key >= '0' && key <= '9') {
    inputDigit(key);
  } else if (key === '.') {
    inputDecimal();
  } else if (key === '+') {
    chooseOperator('+');
  } else if (key === '-') {
    chooseOperator('-');
  } else if (key === '*') {
    chooseOperator('×');
  } else if (key === '/') {
    event.preventDefault(); // stops the browser's quick "find" search from opening
    chooseOperator('÷');
  } else if (key === 'Enter' || key === '=') {
    calculate();
  } else if (key === 'Backspace') {
    deleteLast();
  } else if (key === 'Escape') {
    clearAll();
  } else {
    return; // ignore any other key and skip updating the display
  }

  updateDisplay();
});

/* ----------------------------------------------------------
   10. INITIAL DISPLAY
   ---------------------------------------------------------- */
updateDisplay();
renderHistory();
