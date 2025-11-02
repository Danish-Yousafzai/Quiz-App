const questions = [
    {
        question: "In PTI's political culture, what does the number 804 refer to?", 
        answers:[
            {text: "The date of Pakistan's Independence", correct: false},
            {text: "The article of the constitution about elections", correct: false},
            {text: "The police station where Imran Khan was lodged", correct: true},
            {text: "The number of seats needed to form a government", correct: false},
        ]
        
    },
    {
       question: "What was Imran Khan's famous title in cricket?", 
        answers:[
            {text: "The Lion of Lahore", correct: false},
            {text: "The King of Swing", correct: false},
            {text: " The Cornered Tiger", correct: true},
            {text: "The Sultan of Sixes", correct: false},
        ] 
    },
    {
        question: "In Object-Oriented Programming (OOP), what is the process of creating a new class based on an existing class, inheriting its attributes and methods?", 
        answers:[
            {text: "Polymorphism", correct: false},
            {text: "Encapsulation", correct: false},
            {text: "Inheritance", correct: true},
            {text: "Abstraction", correct: false},
        ]
    },
    {
        question: "Which is the Capital city of Pakistan?", 
        answers:[
            {text: "Islamabad", correct: true},
            {text: "Karachi", correct: false},
            {text: "Punjab", correct: false},
            {text: "KPK", correct: false},
        ]
    },
    {
        question: "What is the national animal of Pakistan?", 
        answers:[
            {text: "Snow Leopard", correct: false},
            {text: "Markhor", correct: true},
            {text: "Bengal Tiger", correct: false},
            {text: "Asiatic Lion", correct: false},
        ]
    },
    {
        question: "What is the national flower of Pakistan?", 
        answers:[
            {text: " Rose", correct: false},
            {text: "Sunflower", correct: false},
            {text: "Lotus", correct: false},
            {text: "Jasmine", correct: true},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-button");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next"
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer =>{
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    } else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = "true";
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `YOU SCORED ${score} OUT OF ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();

    }
})

startQuiz();

