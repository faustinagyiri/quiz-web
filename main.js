// select elements or class from html
const startBtn = document.querySelector(".start-btn");
const popupInfo = document.querySelector(".popup-info");
const exitBtn = document.querySelector(".exit-btn");
const main = document.querySelector(".main");
const continueBtn = document.querySelector(".continue-btn");
const quizSection = document.querySelector(".quiz-section");
const quizBox = document.querySelector(".quiz-box");
const resultBox = document.querySelector(".result-box");
const tryAgainBtn = document.querySelector(".tryAgain-btn");
const goHomeBtn = document.querySelector(".goHome-btn");

// function to display elements, using onclick property
startBtn.onclick = () => {
  popupInfo.classList.add("active");
  main.classList.add("active");
};

exitBtn.onclick = () => {
  popupInfo.classList.remove("active");
  main.classList.remove("active");
};

tryAgainBtn.onclick = () => {
  quizBox.classList.add("active");
  resultBox.classList.remove("active");
  nextBtn.classList.remove("active");

  questionCount = 0;

  questionNumber = 1;

  userScore = 0;
  displayQuestion(0);

  questionCounter(1);

  headerScore();
};

goHomeBtn.onclick = () => {
  quizSection.classList.remove("active");
  resultBox.classList.remove("active");
  nextBtn.classList.remove("active");

  questionCount = 0;

  questionNumber = 1;

  userScore = 0;

  displayQuestion(0);

  questionCounter(1);

  headerScore();
};

continueBtn.onclick = () => {
  quizSection.classList.add("active");
  popupInfo.classList.remove("active");
  main.classList.remove("active");

  quizBox.classList.add("active");

  displayQuestion(0); //invoke function here to display question when clicked

  questionCounter(1); // invoke function to display total question eg 1 of 5.

  headerScore();
};

let questionCount = 0;

let questionNumber = 1;

let userScore = 0;

// function to display next question.
const nextBtn = document.querySelector(".next-btn");
// remember to set previous button also.
nextBtn.onclick = () => {
  if (questionCount < answers.length - 1) {
    questionCount++;
    displayQuestion(questionCount);

    questionNumber++;
    questionCounter(questionNumber);

    nextBtn.classList.remove("active");
  } else {
    // console.log("question completed");
    showResultBox();
  }
};

// getting questions, number and option from array.
const optionList = document.querySelector(".option-list");

function displayQuestion(index) {
  const questionText = document.querySelector(".question-text");

  questionText.textContent = `${answers[index].number}. ${answers[index].question}`;

  let optionTag = `<div class="option"><span>${answers[index].option[0]}</span></div>
  
  <div class="option"><span>${answers[index].option[1]}</span></div>
  
  <div class="option"><span>${answers[index].option[2]}</span></div>
  
  <div class="option"><span>${answers[index].option[3]}</span></div>`;

  optionList.innerHTML = optionTag;

  const option = document.querySelectorAll(".option");
  for (let i = 0; i < option.length; i++) {
    option[i].setAttribute("onclick", "optionSelected(this)");
  }
}

// function to display correct answers.
function optionSelected(answer) {
  let userAnswer = answer.textContent;

  let correctAnswer = answers[questionCount].answer;

  allOptions = optionList.children.length;

  if (userAnswer === correctAnswer) {
    answer.classList.add("correct");

    userScore += 1;

    headerScore();

    // console.log("answer is correct");
  } else {
    answer.classList.add("incorrect");
    // console.log("answer is wrong");

    // if answer is incorect, auto select correct answer.
    for (let i = 0; i < allOptions; i++) {
      if (optionList.children[i].textContent == correctAnswer) {
        optionList.children[i].setAttribute("class", "option correct");
      }
    }
  }

  // if user has selected, disable all options
  for (var i = 0; i < allOptions; i++) {
    optionList.children[i].classList.add("disabled");
  }

  nextBtn.classList.add("active");
}

// function to count questions.
function questionCounter(index) {
  const questionTotal = document.querySelector(".question-total");
  questionTotal.textContent = `${index} of ${answers.length} Questions`;
}

// function to count scores at the top.
function headerScore() {
  const headerScoreText = document.querySelector(".header-score");
  headerScoreText.textContent = `Score ${userScore} / ${answers.length}`;
}

// function to show results or overall scores.
function showResultBox() {
  quizBox.classList.remove("active");
  resultBox.classList.add("active");

  const scoreText = document.querySelector(".score-text");
  scoreText.textContent = `Your Score ${userScore} out of ${answers.length}`;

  circularProgress = document.querySelector(".circular-progress");
  progressValue = document.querySelector(".progress-value");
  let progressStartValue = 0;
  let progressEndValue = (userScore / answers.length) * 100;
  let speed = 20;

  progress = setInterval(() => {
    progressStartValue++;

    progressValue.textContent = `${progressStartValue}%`;
    circularProgress.style.background = `conic-gradient(#c40094 ${
      progressStartValue * 3.6
    }deg, rgba(255, 255, 255, 0.1) 0deg)`;
    if (progressStartValue === progressEndValue) {
      clearInterval(progress);
    }
  }, speed);
}
