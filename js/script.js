document.querySelector("button").addEventListener("click", gradeQuiz);

let attempts = Number(localStorage.getItem("cst336.lab3.attempts"));
document.querySelector("#count").textContent = attempts;

// Shuffle the choices for question 1.
let choices = ["select", "option", "dropdown", "menu"];
while (choices.length > 0) {
    let index = Math.floor(Math.random() * choices.length);
    let choice = choices[index];
    choices.splice(index, 1);

    let radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "q1";
    radio.value = choice;

    let label = document.createElement("label");
    label.textContent = choice;
    label.prepend(radio);
    document.querySelector("#q1Choices").append(label);
}

// Show the feedback and return the points earned.
function checkAnswer(id, correct) {
    let message = document.querySelector(id);
    if (correct) {
        message.innerHTML = '<img src="images/check.svg" alt="">Correct!';
        message.style.color = "green";
        return 20;
    } else {
        message.innerHTML = '<img src="images/x.svg" alt="">Incorrect';
        message.style.color = "firebrick";
        return 0;
    }
}

function gradeQuiz() {
    let score = 0;

    let selected = document.querySelector("input[name=q1]:checked");
    let q1 = "";
    if (selected) {
        q1 = selected.value;
    }
    score += checkAnswer("#q1Message", q1 === "select");

    let q2 = document.querySelector("#q2").value.trim().toLowerCase();
    score += checkAnswer("#q2Message", q2 === "text");

    let q3 = document.querySelector("#q3").value;
    score += checkAnswer("#q3Message", q3 === "color");

    let q4 = document.querySelector("#q4").value;
    score += checkAnswer("#q4Message", q4 === "5");

    let px = document.querySelector("#px").checked;
    let rem = document.querySelector("#rem").checked;
    let bold = document.querySelector("#bold").checked;
    let auto = document.querySelector("#auto").checked;
    score += checkAnswer("#q5Message", px && rem && !bold && !auto);

    let result = document.querySelector("#result");
    result.textContent = "Score: " + score + "/100";
    if (score > 80) {
        result.textContent += " Congratulations!";
    }

    attempts++;
    localStorage.setItem("cst336.lab3.attempts", attempts);
    document.querySelector("#count").textContent = attempts;
}
