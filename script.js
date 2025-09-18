class MathGame {
    constructor() {
        this.timeLeft = 60;
        this.scores = { player1: 0, player2: 0 };
        this.currentEquation = null;
        this.currentAnswer = null;
        this.gameTimer = null;
        this.isGameActive = false;
        
        // Math equations data
        this.equations = [
            { equation: "1 + 5", answer: 6 },
            { equation: "7 - 3", answer: 4 },
            { equation: "4 × 2", answer: 8 },
            { equation: "12 ÷ 3", answer: 4 },
            { equation: "8 + 9", answer: 17 },
            { equation: "15 - 7", answer: 8 },
            { equation: "3 × 6", answer: 18 },
            { equation: "20 ÷ 4", answer: 5 },
            { equation: "11 + 4", answer: 15 },
            { equation: "16 - 9", answer: 7 },
            { equation: "5 × 7", answer: 35 },
            { equation: "24 ÷ 6", answer: 4 },
            { equation: "13 + 8", answer: 21 },
            { equation: "25 - 11", answer: 14 },
            { equation: "6 × 4", answer: 24 },
            { equation: "32 ÷ 8", answer: 4 },
            { equation: "9 + 7", answer: 16 },
            { equation: "18 - 12", answer: 6 },
            { equation: "7 × 3", answer: 21 },
            { equation: "35 ÷ 7", answer: 5 },
            { equation: "14 + 6", answer: 20 },
            { equation: "22 - 15", answer: 7 },
            { equation: "8 × 5", answer: 40 },
            { equation: "28 ÷ 7", answer: 4 },
            { equation: "17 + 9", answer: 26 }
        ];
        
        this.initializeElements();
        this.bindEvents();
    }
    
    initializeElements() {
        // Screens
        this.startScreen = document.getElementById('start-screen');
        this.gameScreen = document.getElementById('game-screen');
        this.endScreen = document.getElementById('end-screen');
        
        // Buttons
        this.startBtn = document.getElementById('start-btn');
        this.restartBtn = document.getElementById('restart-btn');
        
        // Game elements
        this.timerElement = document.getElementById('timer');
        this.equationElement = document.getElementById('equation');
        this.answer1Input = document.getElementById('answer1');
        this.answer2Input = document.getElementById('answer2');
        this.score1Element = document.getElementById('score1');
        this.score2Element = document.getElementById('score2');
        
        // End screen elements
        this.winnerText = document.getElementById('winner-text');
        this.finalScore1 = document.getElementById('final-score1');
        this.finalScore2 = document.getElementById('final-score2');
    }
    
    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startGame());
        this.restartBtn.addEventListener('click', () => this.resetGame());
        
        this.answer1Input.addEventListener('input', (e) => this.checkAnswer(1, e.target.value));
        this.answer2Input.addEventListener('input', (e) => this.checkAnswer(2, e.target.value));
        
        // Allow Enter key to submit answers
        this.answer1Input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.checkAnswer(1, e.target.value);
            }
        });
        
        this.answer2Input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.checkAnswer(2, e.target.value);
            }
        });
    }
    
    startGame() {
        this.isGameActive = true;
        this.showScreen('game');
        this.generateNewEquation();
        this.startTimer();
        this.answer1Input.focus();
    }
    
    startTimer() {
        this.gameTimer = setInterval(() => {
            this.timeLeft--;
            this.timerElement.textContent = this.timeLeft;
            
            if (this.timeLeft <= 0) {
                this.endGame();
            }
        }, 1000);
    }
    
    generateNewEquation() {
        const randomIndex = Math.floor(Math.random() * this.equations.length);
        this.currentEquation = this.equations[randomIndex];
        this.currentAnswer = this.currentEquation.answer;
        this.equationElement.textContent = this.currentEquation.equation;
        
        // Clear input fields and remove any styling
        this.answer1Input.value = '';
        this.answer2Input.value = '';
        this.answer1Input.parentElement.classList.remove('correct');
        this.answer2Input.parentElement.classList.remove('correct');
    }
    
    checkAnswer(player, answer) {
        if (!this.isGameActive) return;
        
        const numAnswer = parseInt(answer);
        
        if (numAnswer === this.currentAnswer) {
            // Correct answer
            this.scores[`player${player}`]++;
            this.updateScoreDisplay();
            
            // Visual feedback
            const playerElement = player === 1 ? this.answer1Input.parentElement : this.answer2Input.parentElement;
            playerElement.classList.add('correct');
            
            // Generate new equation after a short delay
            setTimeout(() => {
                this.generateNewEquation();
            }, 500);
        }
    }
    
    updateScoreDisplay() {
        this.score1Element.textContent = this.scores.player1;
        this.score2Element.textContent = this.scores.player2;
    }
    
    endGame() {
        this.isGameActive = false;
        clearInterval(this.gameTimer);
        
        // Update final scores
        this.finalScore1.textContent = this.scores.player1;
        this.finalScore2.textContent = this.scores.player2;
        
        // Determine winner
        if (this.scores.player1 > this.scores.player2) {
            this.winnerText.textContent = '🏆 Player 1 Wins!';
            this.winnerText.classList.add('winner');
        } else if (this.scores.player2 > this.scores.player1) {
            this.winnerText.textContent = '🏆 Player 2 Wins!';
            this.winnerText.classList.add('winner');
        } else {
            this.winnerText.textContent = '🤝 It\'s a Tie!';
            this.winnerText.style.color = '#f39c12';
        }
        
        this.showScreen('end');
    }
    
    resetGame() {
        // Reset game state
        this.timeLeft = 60;
        this.scores = { player1: 0, player2: 0 };
        this.isGameActive = false;
        
        // Clear timer
        if (this.gameTimer) {
            clearInterval(this.gameTimer);
        }
        
        // Reset display
        this.timerElement.textContent = '60';
        this.updateScoreDisplay();
        this.winnerText.classList.remove('winner');
        this.winnerText.style.color = '';
        
        // Show start screen
        this.showScreen('start');
    }
    
    showScreen(screenType) {
        // Hide all screens
        this.startScreen.classList.add('hidden');
        this.gameScreen.classList.add('hidden');
        this.endScreen.classList.add('hidden');
        
        // Show the requested screen
        switch (screenType) {
            case 'start':
                this.startScreen.classList.remove('hidden');
                break;
            case 'game':
                this.gameScreen.classList.remove('hidden');
                break;
            case 'end':
                this.endScreen.classList.remove('hidden');
                break;
        }
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new MathGame();
});
