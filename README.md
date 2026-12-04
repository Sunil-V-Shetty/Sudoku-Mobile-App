# Sudoku Solver

A React Native and Expo app for entering a Sudoku puzzle, checking whether the starting grid is valid, and finding a solution. The app includes an editable 9×9 grid, undo and redo, clear and delete controls, instructions, and an About screen.

## Screenshots

| Enter a puzzle | Solution | Instructions |
| --- | --- | --- |
| ![Sudoku input screen](images/InputSolve.png) | ![Solved Sudoku screen](images/Solution.png) | ![Sudoku instructions](images/Instructions.png) |

## Run locally

The app uses Expo SDK 58, React Native 0.88, and React Navigation 7. Use Node.js 22.13 or newer.

```bash
npm ci
npm start
```

Press `a` in the Expo terminal to open the Android app, or use `npm run android` with an Android emulator already running. You can also use `npm run ios` or `npm run web`.

## How it works

1. Enter the known numbers in the 9×9 grid.
2. Select **Solve**. The app checks the entered clues for duplicate values in any row, column, or 3×3 box.
3. If the clues are valid and solvable, the solution screen displays the completed grid.

The solver uses recursive backtracking. Undo, redo, clear, and delete controls help correct the input grid.

## Project structure

```text
App.js                  Root drawer and stack navigation
index.js                Expo application entry point
Sudoku.js               Sudoku validation and backtracking solver
components/              Shared navigation controls
pages/
  InputSolve.js         Puzzle input and editing
  Solution.js           Solved puzzle display
  Instructions.js       In-app instructions
  About.js              Creator and project links
images/                 README walkthrough screenshots
assets/                 App icon, splash screen, and web favicon
```

## Technology

- React Native and JavaScript
- Expo SDK 58
- React Navigation 7 drawer and native stack navigation

## Creator

Created by **Sunil V**.

- [LinkedIn](https://www.linkedin.com/in/sunil-shetty-166395284/)
