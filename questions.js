const correctAnswers = {
  question1: "B",
  question2: "A",
  question3: "C",
  question4: "D",
}

function checkClickAnswer(event) {

  const clickedAnswerElement = event.currentTarget;

  const selectedAnswer = clickedAnswerElement.dataset.answer;

  const questionsId = clickedAnswerElement.closest('ol.answers').dataset.id;

  const correctAnswer = correctAnswers[questionsId];



  let answerColorCode;
  if (selectedAnswer === correctAnswer) {
    message = '正解';
    answerColorCode = "";
  } else {
    message = '残念';
    answerColorCode = "#f05959";
  }

  alert(message);

  document.querySelector('span#correct-answers').style.color = answerColorCode;

  document.querySelector('div#section-correct-answer').style.display = 'block';
}

const answersList = document.querySelectorAll("ol.answers li");
answersList.forEach(li => li.addEventListener('click', checkClickAnswer));
