# Sudoku Solver

A React Native and Expo app for entering a Sudoku puzzle, checking whether the starting grid is valid, and finding a solution. The app includes an editable 9×9 grid, undo and redo, clear and delete controls, instructions, and an About screen.

## Screenshots

| Enter a puzzle | Solution | Instructions |
| --- | --- | --- |
| ![Sudoku input screen](images/InputSolve.png) | ![Solved Sudoku screen](images/Solution.png) | ![Sudoku instructions](images/Instructions.png) |

## Run locally

This project uses Expo SDK 38 and React Native 0.62. It is an older Expo project; current Expo Go versions may not support it. Use a compatible Expo SDK 38 environment or upgrade the project before expecting it to run with current tooling.

```bash
npm install
npm start
```

Use the Expo CLI prompts to open an iOS or Android simulator, or connect a compatible device. The `ios`, `android`, and `web` scripts are also available.

## How it works

1. Enter the known numbers in the 9×9 grid.
2. Select **Solve**. The app checks the entered clues for duplicate values in any row, column, or 3×3 box.
3. If the clues are valid and solvable, the solution screen displays the completed grid.

The solver uses recursive backtracking. Undo, redo, clear, and delete controls help correct the input grid.

## Project structure

```text
App.js                  Root drawer navigation
Sudoku.js               Sudoku validation and backtracking solver
components/Header.js    Shared app header
pages/
  InputSolve.js         Puzzle input and editing
  Solution.js           Solved puzzle display
  Instructions.js       In-app instructions
  About.js              Creator and project links
stacks/                 Screen stack navigators
images/                 README walkthrough screenshots
assets/                 App icon, splash screen, and web favicon
```

## Technology

- React Native and JavaScript
- Expo SDK 38
- React Navigation 4 drawer and stack navigation

## Creator

Created by **Sunil V**.

- [LinkedIn](https://www.linkedin.com/in/sunil-shetty-166395284/)
