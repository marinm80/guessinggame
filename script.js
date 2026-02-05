/**
 * Number Guessing Game - JavaScript (ES7+)
 * A game where the user guesses a random number between 1 and 100
 */

// ===================================
// GAME STATE MANAGEMENT
// ===================================

/**
 * Game state object to track all game variables
 * Using const with object for mutable state management
 */
const gameState = {
    secretNumber: 0,      // The number to guess
    attempts: 0,          // Current number of attempts
    gamesPlayed: 0,       // Total games played
    bestScore: null,      // Best score (fewest attempts)
    isGameOver: false     // Game status flag
};

// ===================================
// DOM ELEMENT REFERENCES
// ===================================

/**
 * Cache DOM elements for better performance
 * Using const as these references won't change
 */
const elements = {
    form: document.getElementById('guessForm'),
    input: document.getElementById('guessInput'),
    message: document.getElementById('message'),
    attempts: document.querySelector('.game__attempts-count'),
    resetBtn: document.getElementById('resetBtn'),
    bestScore: document.getElementById('bestScore'),
    gamesPlayed: document.getElementById('gamesPlayed')
};

// ===================================
// CORE GAME FUNCTIONS
// ===================================

/**
 * Generates a random number between min and max (inclusive)
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Random number between min and max
 */
const generateRandomNumber = (min = 1, max = 100) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Initializes a new game
 * Resets all game state and UI elements
 */
const initializeGame = () => {
    // Generate new secret number
    gameState.secretNumber = generateRandomNumber(1, 100);
    gameState.attempts = 0;
    gameState.isGameOver = false;

    // Reset UI elements
    updateMessage('Make your first guess!', 'default');
    updateAttempts();
    resetInputField();
    
    // Enable form input
    elements.input.disabled = false;
    
    console.log('🎮 New game started! Secret number:', gameState.secretNumber);
};

/**
 * Updates the message display with different styles
 * @param {string} text - Message to display
 * @param {string} type - Message type: 'default', 'success', 'error', 'warning'
 */
const updateMessage = (text, type = 'default') => {
    // Remove all modifier classes
    elements.message.classList.remove(
        'game__message--success',
        'game__message--error',
        'game__message--warning'
    );

    // Add appropriate modifier class based on type
    if (type !== 'default') {
        elements.message.classList.add(`game__message--${type}`);
    }

    // Update text content
    elements.message.textContent = text;
};

/**
 * Updates the attempts counter display
 */
const updateAttempts = () => {
    elements.attempts.textContent = gameState.attempts;
};

/**
 * Resets and focuses the input field
 */
const resetInputField = () => {
    elements.input.value = '';
    elements.input.focus();
};

/**
 * Processes the user's guess and provides feedback
 * @param {number} guess - The user's guessed number
 */
const processGuess = (guess) => {
    // Increment attempt counter
    gameState.attempts++;
    updateAttempts();

    // Validate guess is within range
    if (guess < 1 || guess > 100) {
        updateMessage('Please enter a number between 1 and 100!', 'warning');
        return;
    }

    // Compare guess with secret number
    if (guess === gameState.secretNumber) {
        handleCorrectGuess();
    } else if (guess > gameState.secretNumber) {
        updateMessage('📉 Too high! Try a lower number.', 'error');
        resetInputField();
    } else {
        updateMessage('📈 Too low! Try a higher number.', 'warning');
        resetInputField();
    }
};

/**
 * Handles the logic when user guesses correctly
 */
const handleCorrectGuess = () => {
    // Mark game as over
    gameState.isGameOver = true;
    
    // Update games played counter
    gameState.gamesPlayed++;
    elements.gamesPlayed.textContent = gameState.gamesPlayed;

    // Update best score if this is better or first win
    if (gameState.bestScore === null || gameState.attempts < gameState.bestScore) {
        gameState.bestScore = gameState.attempts;
        elements.bestScore.textContent = gameState.bestScore;
    }

    // Display success message
    const message = gameState.attempts === 1
        ? '🎉 Amazing! You got it in just 1 attempt!'
        : `🎉 Correct! You found it in ${gameState.attempts} attempts!`;
    
    updateMessage(message, 'success');

    // Disable input after winning
    elements.input.disabled = true;

    // Save game statistics to localStorage
    saveGameStats();
};

/**
 * Saves game statistics to localStorage
 * Using ES7+ features like optional chaining
 */
const saveGameStats = () => {
    const stats = {
        gamesPlayed: gameState.gamesPlayed,
        bestScore: gameState.bestScore
    };

    // Try-catch for safe localStorage access
    try {
        localStorage.setItem('guessingGameStats', JSON.stringify(stats));
    } catch (error) {
        console.error('Failed to save stats:', error);
    }
};

/**
 * Loads game statistics from localStorage
 */
const loadGameStats = () => {
    try {
        const savedStats = localStorage.getItem('guessingGameStats');
        
        // Optional chaining and nullish coalescing
        if (savedStats) {
            const stats = JSON.parse(savedStats);
            gameState.gamesPlayed = stats?.gamesPlayed ?? 0;
            gameState.bestScore = stats?.bestScore ?? null;

            // Update UI with loaded stats
            elements.gamesPlayed.textContent = gameState.gamesPlayed;
            elements.bestScore.textContent = gameState.bestScore ?? '-';
        }
    } catch (error) {
        console.error('Failed to load stats:', error);
    }
};

// ===================================
// EVENT HANDLERS
// ===================================

/**
 * Handles form submission
 * @param {Event} event - Form submit event
 */
const handleFormSubmit = (event) => {
    // Prevent default form submission
    event.preventDefault();

    // Don't process if game is over
    if (gameState.isGameOver) {
        return;
    }

    // Get and parse user input
    const userGuess = parseInt(elements.input.value, 10);

    // Validate input is a number
    if (isNaN(userGuess)) {
        updateMessage('Please enter a valid number!', 'warning');
        return;
    }

    // Process the guess
    processGuess(userGuess);
};

/**
 * Handles reset button click
 */
const handleReset = () => {
    initializeGame();
};

// ===================================
// EVENT LISTENERS
// ===================================

/**
 * Attach event listeners using modern arrow functions
 */
elements.form.addEventListener('submit', handleFormSubmit);
elements.resetBtn.addEventListener('click', handleReset);

// Keyboard shortcut: Press 'N' to start new game
document.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() === 'n' && event.altKey) {
        event.preventDefault();
        handleReset();
    }
});

// ===================================
// GAME INITIALIZATION
// ===================================

/**
 * Initialize game when DOM is fully loaded
 * Using IIFE (Immediately Invoked Function Expression)
 */
(() => {
    console.log('🚀 Guessing Game Loading...');
    
    // Load saved statistics
    loadGameStats();
    
    // Start first game
    initializeGame();
    
    console.log('✅ Game Ready!');
})();
