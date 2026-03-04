var form = document.getElementById("myForm");
var answer = document.getElementById("answer");
var message = document.getElementById("message");
var showAnswer = document.getElementById("showAnswer");

if (form) {
    form.onsubmit = function(event) {
        event.preventDefault();
        if (answer.value == "") {
            alert("Please write something");
        } else {
            showAnswer.innerHTML = answer.value;
            message.classList.add("text-green-400")
            message.innerHTML = "Answer Submitted Successfully";
            answer.value = "";
        }
    };
}


var addBtn = document.getElementById("addBtn");
var subjectInput = document.getElementById("subjectInput");
var subjectList = document.getElementById("subjectList");


document.addEventListener("DOMContentLoaded", function () {
    var savedSubjects = JSON.parse(localStorage.getItem("favorites"));

    savedSubjects.forEach(function(subject) {
        addSubjectToList(subject);
    });
});

if (addBtn) {
    addBtn.onclick = function () {
        var subject = subjectInput.value;

        if (subject === "") {
            alert("Please select a subject");
            return;
        }

        addSubjectToList(subject);

     
        var savedSubjects = JSON.parse(localStorage.getItem("favorites"));
        savedSubjects.push(subject);
        localStorage.setItem("favorites", JSON.stringify(savedSubjects));

        subjectInput.value = "";
    };
}

function addSubjectToList(subject) {
    var li = document.createElement("li");
    li.textContent = subject + " ";

    var delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = function () {
        li.remove();
        removeFromStorage(subject);
    };

    li.appendChild(delBtn);
    subjectList.appendChild(li);
}

function removeFromStorage(subject) {
    var savedSubjects = JSON.parse(localStorage.getItem("favorites")) || [];
    savedSubjects = savedSubjects.filter(s => s !== subject);
    localStorage.setItem("favorites", JSON.stringify(savedSubjects));
}





var coursesContainer = document.getElementById("coursesContainer");

if (coursesContainer) {
    var savedSubjects = JSON.parse(localStorage.getItem("favorites"));

    savedSubjects.forEach(function(subject) {
        var courseDiv = document.createElement("div");
        courseDiv.className = "flex justify-between items-center bg-gray-50 rounded-xl p-4 hover:shadow-md transition mb-4";

        courseDiv.innerHTML = `
            <div>
                <h1 class="font-semibold text-lg">${subject}</h1>
                <h3 class="text-gray-500 text-sm">Dr. Ahmed Mohamed</h3>
            </div>
            <button class="bg-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-200 transition text-sm font-medium">
                Remove From Favorites
            </button>
        `;

        courseDiv.querySelector("button").onclick = function() {
            courseDiv.remove();
            removeFromStorage(subject);
        };

        coursesContainer.appendChild(courseDiv);
    });
}