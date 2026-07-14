# Simple Calculator

A beginner-friendly calculator web app that looks like a modern smartphone calculator. Built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no build tools.

## Features

- Smartphone-style design: centered, rounded corners, soft shadow, responsive
- Large, right-aligned display that keeps long numbers readable
- Basic arithmetic: add, subtract, multiply, divide
- Decimal number support
- Percentage (%) conversion
- **AC** clears everything, **⌫** deletes the last digit
- Friendly error message for division by zero
- Keyboard support: numbers, `+ - * /`, `Enter` for `=`, `Backspace` for delete, `Escape` for AC
- Button hover and click animations
- **Bonus:** dark/light mode toggle, calculation history panel, copy result button

## Folder structure

```
calculator/
│── index.html     → the page structure
│── style.css       → all the styling
│── script.js       → all the calculator logic
└── README.md
```

## How to run it

No installation needed — it's a static site.

1. Download the `calculator` folder.
2. Double-click `index.html` to open it in your browser.

That's it! (You can also open it with a tool like the VS Code "Live Server" extension if you'd like auto-reloading while you edit.)

## How the code is organized

- **index.html** — the layout: the display, the tool buttons (History/Copy), the number/operator grid, and the history panel.
- **style.css** — uses CSS variables (`:root`) for colors, so dark mode and light mode just swap variable values. The button grid is built with CSS Grid.
- **script.js** — organized into small functions, each with one job:
  - `inputDigit`, `inputDecimal` — handle typing numbers
  - `chooseOperator`, `calculate` — handle the math
  - `clearAll`, `deleteLast`, `inputPercent` — handle the function buttons
  - `updateDisplay`, `showError` — handle what's shown on screen
  - `addToHistory`, `renderHistory`, `clearHistory` — handle the history panel
  - `toggleTheme`, `copyResult` — handle the bonus features
  - A single `handleButtonPress` function reads which button was clicked and calls the right function above it
  - All listeners are attached with `addEventListener` — there's no JavaScript inside the HTML

This structure is meant to make it easy to read top-to-bottom and a good reference for learning how a calculator app is put together.

## Possible next steps

- Add a sound effect on button press
- Save history to `localStorage` so it survives a page refresh
- Add more operations (square root, memory buttons, etc.)

## License

Free to use for learning and practice.
