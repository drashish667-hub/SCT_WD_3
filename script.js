const quizData = [
    {
        id: 1,
        question: "What is the capital of France?",
        type: "single",
        answers: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2
    },
    {
        id: 2,
        question: "Which of the following are programming languages? (Select all that apply)",
        type: "multi",
        answers: ["JavaScript", "HTML", "Python", "CSS"],
        correct: [0, 2]
    },
    {
        id: 3,
        question: "The largest planet in our solar system is ______.",
        type: "fill",
        answer: "jupiter",
        acceptableAnswers: ["jupiter", "Jupiter", "JUPITER", "Jupitar"]
    },
    {
        id: 4,
        question: "What is the chemical symbol for Gold?",
        type: "single",
        answers: ["Au", "Ag", "Fe", "Cu"],
        correct: 0
    },
    {
        id: 5,
        question: "Which of these are fruits? (Select all that apply)",
        type: "multi",
        answers: ["Apple", "Carrot", "Banana", "Lettuce"],
        correct: [0, 2]
    },
    {
        id: 6,
        question: "The speed of light is approximately ______ meters per second.",
        type: "fill",
        answer: "300000000",
        acceptableAnswers: ["300000000", "3e8", "3x10^8", "3e+8"]
    },
    {
        id: 7,
        question: "What is the smallest country in the world?",
        type: "single",
        answers: ["Monaco", "Vatican City", "Liechtenstein", "Malta"],
        correct: 1
    },
    {
        id: 8,
        question: "Which programming paradigms are object-oriented? (Select all that apply)",
        type: "multi",
        answers: ["Java", "Functional", "Procedural", "C++"],
        correct: [0, 3]
    },
    {
        id: 9,
        question: "The Great Wall of China was built over a period of more than ______ years.",
        type: "fill",
        answer: "2000",
        acceptableAnswers: ["2000", "2,000", "two thousand"]
    },
    {
        id: 10,
        question: "Which element has the atomic number 1?",
        type: "single",
        answers: ["Helium", "Hydrogen", "Lithium", "Beryllium"],
        correct: 1
    }
];

class QuizApp {
    constructor() {
        this.quizData = quizData;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.answers = new Array(this.quizData.length).fill(null);
        this.correctAnswers = 0;
        this.incorrectAnswers = 0;

        this.setupElements();
        this.attachEventListeners();
    }

    setupElements() {
        this.welcomeScreen = document.getElementById('welcomeScreen');
        this.quizScreen = document.getElementById('quizScreen');
        this.resultsScreen = document.getElementById('resultsScreen');

        this.startQuizBtn = document.getElementById('startQuizBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.retakeQuizBtn = document.getElementById('retakeQuizBtn');

        this.progressBar = document.getElementById('progressBar');
        this.questionNumber = document.getElementById('questionNumber');
        this.questionTitle = document.getElementById('questionTitle');
        this.answersContainer = document.getElementById('answersContainer');

        this.totalQuestions = document.getElementById('totalQuestions');
        this.scoreNumber = document.getElementById('scoreNumber');
        this.totalScore = document.getElementById('totalScore');
        this.correctCount = document.getElementById('correctCount');
        this.incorrectCount = document.getElementById('incorrectCount');
        this.feedbackMessage = document.getElementById('feedbackMessage');
    }

    attachEventListeners() {
        this.startQuizBtn.addEventListener('click', () => this.startQuiz());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.prevBtn.addEventListener('click', () => this.previousQuestion());
        this.retakeQuizBtn.addEventListener('click', () => this.restartQuiz());
    }

    startQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctAnswers = 0;
        this.incorrectAnswers = 0;
        this.answers = new Array(this.quizData.length).fill(null);

        this.showScreen('quiz');
        this.loadQuestion(0);
    }

    loadQuestion(index) {
        const question = this.quizData[index];
        this.currentQuestionIndex = index;

        this.questionNumber.textContent = index + 1;
        this.totalQuestions.textContent = this.quizData.length;
        this.questionTitle.textContent = question.question;

        const progress = ((index + 1) / this.quizData.length) * 100;
        this.progressBar.style.width = progress + '%';

        this.answersContainer.innerHTML = '';

        if (question.type === 'single') {
            this.renderSingleChoice(question, index);
        } else if (question.type === 'multi') {
            this.renderMultiChoice(question, index);
        } else if (question.type === 'fill') {
            this.renderFillBlanks(question, index);
        }

        this.updateButtonStates();
    }

    renderSingleChoice(question, index) {
        question.answers.forEach((answer, i) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'answer-option';

            const input = document.createElement('input');
            input.type = 'radio';
            input.name = `question-${index}`;
            input.value = i;
            input.id = `answer-${index}-${i}`;

            if (this.answers[index] !== null && this.answers[index].includes(i)) {
                input.checked = true;
            }

            input.addEventListener('change', (e) => {
                this.answers[index] = [parseInt(e.target.value)];
            });

            const label = document.createElement('label');
            label.htmlFor = `answer-${index}-${i}`;
            label.className = 'answer-label';
            label.textContent = answer;

            const inputWrapper = document.createElement('div');
            inputWrapper.className = 'answer-input';

            optionDiv.appendChild(input);
            optionDiv.appendChild(inputWrapper);
            optionDiv.appendChild(label);
            this.answersContainer.appendChild(optionDiv);
        });
    }

    renderMultiChoice(question, index) {
        question.answers.forEach((answer, i) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'answer-option';

            const input = document.createElement('input');
            input.type = 'checkbox';
            input.name = `question-${index}`;
            input.value = i;
            input.id = `answer-${index}-${i}`;

            if (this.answers[index] !== null && this.answers[index].includes(i)) {
                input.checked = true;
            }

            input.addEventListener('change', () => {
                if (!this.answers[index]) {
                    this.answers[index] = [];
                }

                if (input.checked) {
                    if (!this.answers[index].includes(i)) {
                        this.answers[index].push(i);
                    }
                } else {
                    this.answers[index] = this.answers[index].filter(ans => ans !== i);
                }
            });

            const label = document.createElement('label');
            label.htmlFor = `answer-${index}-${i}`;
            label.className = 'answer-label';
            label.textContent = answer;

            optionDiv.appendChild(input);
            optionDiv.appendChild(label);
            this.answersContainer.appendChild(optionDiv);
        });
    }

    renderFillBlanks(question, index) {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'fill-blank-input';
        input.placeholder = 'Type your answer here...';

        if (this.answers[index] !== null) {
            input.value = this.answers[index];
        }

        input.addEventListener('input', (e) => {
            this.answers[index] = e.target.value.trim();
        });

        this.answersContainer.appendChild(input);
        input.focus();
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.quizData.length - 1) {
            this.loadQuestion(this.currentQuestionIndex + 1);
        } else {
            this.submitQuiz();
        }
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.loadQuestion(this.currentQuestionIndex - 1);
        }
    }

    submitQuiz() {
        this.calculateScore();
        this.showResults();
    }

    calculateScore() {
        this.correctAnswers = 0;
        this.incorrectAnswers = 0;

        this.quizData.forEach((question, index) => {
            const userAnswer = this.answers[index];

            if (userAnswer === null || userAnswer === '') {
                this.incorrectAnswers++;
                return;
            }

            let isCorrect = false;

            if (question.type === 'single') {
                isCorrect = userAnswer[0] === question.correct;
            } else if (question.type === 'multi') {
                isCorrect = JSON.stringify(userAnswer.sort()) === 
                           JSON.stringify(question.correct.sort());
            } else if (question.type === 'fill') {
                isCorrect = question.acceptableAnswers.some(
                    acc => acc.toLowerCase() === userAnswer.toLowerCase()
                );
            }

            if (isCorrect) {
                this.correctAnswers++;
            } else {
                this.incorrectAnswers++;
            }
        });

        this.score = Math.round((this.correctAnswers / this.quizData.length) * 100);
    }

    showResults() {
        this.showScreen('results');

        this.scoreNumber.textContent = this.score;
        this.totalScore.textContent = `${this.correctAnswers}/${this.quizData.length}`;
        this.correctCount.textContent = this.correctAnswers;
        this.incorrectCount.textContent = this.incorrectAnswers;

        let feedback = '';
        if (this.score >= 90) {
            feedback = 'Outstanding! You mastered this quiz!';
        } else if (this.score >= 75) {
            feedback = 'Great job! You have a solid understanding.';
        } else if (this.score >= 60) {
            feedback = 'Good effort! Keep practicing to improve.';
        } else {
            feedback = 'Keep trying! Review the material and retake the quiz.';
        }

        this.feedbackMessage.textContent = feedback;
    }

    restartQuiz() {
        this.startQuiz();
    }

    updateButtonStates() {
        this.prevBtn.disabled = this.currentQuestionIndex === 0;
        
        if (this.currentQuestionIndex === this.quizData.length - 1) {
            this.nextBtn.textContent = 'Submit';
        } else {
            this.nextBtn.textContent = 'Next';
        }
    }

    showScreen(screenName) {
        this.welcomeScreen.classList.remove('active');
        this.quizScreen.classList.remove('active');
        this.resultsScreen.classList.remove('active');

        if (screenName === 'welcome') {
            this.welcomeScreen.classList.add('active');
        } else if (screenName === 'quiz') {
            this.quizScreen.classList.add('active');
        } else if (screenName === 'results') {
            this.resultsScreen.classList.add('active');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
    document.getElementById('welcomeScreen').classList.add('active');
});
