
let currentQuestion = null;
const container = document.getElementById("questionsContainer");
const Modal = document.getElementById("modal");
const QuestionTitle=document.getElementById("titleInput");
const QuestionDescription=document.getElementById("descInput");
const AnswerModel=document.getElementById("answerModal");

document.querySelectorAll(".openAskModal").forEach(button => {
  button.addEventListener("click", function () {
    Modal.classList.remove("hidden");
    Modal.classList.add("flex");
  });
});


function closeModal() {
  Modal.classList.add("hidden");
  Modal.classList.remove("flex");
}



function submitQuestion() {
  const title = QuestionTitle.value;
  const desc = QuestionDescription.value;


  if (!title || !desc ) {
    alert("Please fill all fields");
    return;
  }

  const card = document.createElement("div");
  card.className = "question-card border rounded-2xl p-6 hover:shadow-md transition";

  card.innerHTML = `
    <div class="flex justify-between items-start">
      <div>
        <h2 class="text-xl font-semibold mb-2">${title}</h2>
        <p class="text-gray-600 mb-3">${desc}</p>
        <p class="text-sm text-gray-500">
          You • just now • 
       
        </p>
      </div>

      <button onclick="deleteQuestion(this)" class="text-red-600">Delete</button>
    </div>

    <div class="flex justify-between items-center mt-5 text-gray-600 text-sm">
      <div class="flex gap-6">
        
        <span class="answer-count"> 0 Answers</span>
      </div>

      <button onclick="openAnswerModal(this)" class="text-blue-600 hover:underline">
        Add Answer
      </button>
    </div>

    <div class="answers mt-4 space-y-3"></div>
  `;

  container.append(card);

  QuestionTitle.value = "";
  QuestionDescription.value = "";


  closeModal();
}

function deleteQuestion(btn) {
  btn.closest(".question-card").remove();
}


function openAnswerModal(btn) {
  currentQuestion = btn.closest(".question-card");
  AnswerModel.classList.remove("hidden");
  AnswerModel.classList.add("flex");
}

function closeAnswerModal() {
  AnswerModel.classList.add("hidden");
  AnswerModel.classList.remove("flex");
  document.getElementById("answerInput").value = "";
}

function submitAnswer() {
  const text = document.getElementById("answerInput").value;

  if (!text) {
    alert("Answer cannot be empty");
    return;
  }

  const answersContainer = currentQuestion.querySelector(".answers");

  const answer = document.createElement("div");
  answer.className = "border rounded-xl p-3 bg-gray-50 flex justify-between items-start";

  answer.innerHTML = `
    <div>
      <p class="text-gray-700">${text}</p>
      <p class="text-xs text-gray-400 mt-1">You • just now</p>
    </div>
    <button onclick="this.parentElement.remove(); updateAnswerCount();" 
      class="text-red-500 text-sm">Delete</button>
  `;

  answersContainer.appendChild(answer);

  updateAnswerCount();

  closeAnswerModal();
}

function updateAnswerCount() {
  const answersContainer = currentQuestion.querySelector(".answers");
  const count = answersContainer.children.length;
  currentQuestion.querySelector(".answer-count").innerText = ` ${count} Answers`;
}



Modal.addEventListener("click", function(e) {
  if (e.target === this) closeModal();
});

AnswerModel.addEventListener("click", function(e) {
  if (e.target === this) closeAnswerModal();
});

