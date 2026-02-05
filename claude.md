# Guessing Game - Project Rules

## Project Overview
A number guessing game where users try to guess a randomly generated number with helpful hints.

## Technical Requirements

### HTML
- Use **semantic HTML5 tags** for better accessibility and structure
- Tags to use: `<header>`, `<main>`, `<section>`, `<footer>`, `<article>`, etc.
- Proper form elements with labels
- Accessibility attributes where needed

### CSS
- Follow **BEM (Block Element Modifier)** methodology for class naming
  - Block: `.game`
  - Element: `.game__title`
  - Modifier: `.game__button--disabled`
- Use **Flexbox** for one-dimensional layouts
- Use **Grid** for two-dimensional layouts
- Responsive design principles
- Clean, maintainable structure

### JavaScript
- Use **ES7+** features including:
  - Arrow functions
  - Template literals
  - Const/Let (no var)
  - Async/await (if needed)
  - Object/Array destructuring
  - Spread operator
  - Optional chaining
  - Includes, find, filter methods
- Proper code comments explaining functionality
- Event-driven architecture

## Game Logic
1. Generate a random number between 1-100
2. User inputs their guess
3. Provide feedback:
   - "Too high!" if guess > target
   - "Too low!" if guess < target
   - "Correct!" if guess === target
4. Track number of attempts
5. Option to restart game

## Code Quality
- Clear, descriptive variable names
- Comprehensive comments
- Modular, reusable functions
- Proper error handling
