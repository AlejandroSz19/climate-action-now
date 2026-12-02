function validateForm() {
	const answer = document.getElementById("answer").value.trim();
	const answerError = document.getElementById("answer-error");

	answerError.textContent = "";

	let isValid = true;

	if (answer === "" || answer.length < 2) {
		answerError.textContent = "Invalid, try again.";
		isValid = false;
	}

	if (isValid) {
		alert("Form Submitted, thank you!");
		return true;
	} else {
		return false;
	}
}