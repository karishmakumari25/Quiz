const questions = [
{
    question: "Which language is mainly used for styling web pages?",
    answer: [
        {text: "JavaScript", correct: false},
        {text: "HTML", correct: false},
        {text: "CSS", correct: true},
        {text: "Python", correct: false},
    ]
},
{
    question: "Which language is used to add interactivity to a website?",
    answer: [
        {text: "HTML", correct: false}, 
        {text: "CSS", correct: false},
        {text: "Python", correct: false},
        {text: "JavaScript", correct: true},
    ]
},
{
    question: "Which language is used to structure web pages?",
    answer: [
        {text: "CSS", correct: false},
        {text: "Python", correct: false},
        {text: "HTML", correct: true},
        {text: "Giraffe", correct: false},
    ]
},
{
    question: "Which of the following is a Python data type?",
    answer: [
        {text: "Div", correct: false},
        {text: "List", correct: true},
        {text: "Style", correct: false},
        {text: "Button", correct: false},
    ]
}
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = (currentQuestionIndex + 1);

    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answer.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButton.children).forEach(button => {
        if(button.dataset.correct === "ture"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`; 
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();


