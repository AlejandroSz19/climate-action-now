// Code heavily inspired by the form validation class!
// Took what I could understand and tried to implement it here.
var questions = [
	"Since when has the man-made climate change been a problem?",
	"What 'revolution' took place in the year named in the last question?",
	"What is the primary reason for climate change?",
	"What gas is mostly responsible for climate change?",
	"What is the greenhouse effect?"
];

var current = 0; 

function validateForm() {
	var answer = document.getElementById("answer").value.trim();

	if (answer.length < 2) {
		document.getElementById("answer-error").textContent = "Invalid, try again.";
		return false;
	}

	document.getElementById("answer-error").textContent = "";
	document.getElementById("answer").value = "";

	current = current + 1;

	if (current < questions.length) {
		document.getElementById("question-number").textContent = "Question " + (current + 1);
		document.getElementById("question-text").textContent = questions[current];
	} else {
		prompt("Thank you, quiz completed! Enter your email address to send the results to:");
		document.getElementById("question-number").textContent = "Quiz complete!";
		document.getElementById("question-text").textContent = "Thanks for taking part.";
		document.getElementById("quiz-form").style.display = "none";
	}

	return false; 
}