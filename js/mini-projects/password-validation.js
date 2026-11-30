const passwordEl = document.getElementById('password');
const paragraphElOne = document.getElementById('password-msg-1');
const paragraphElTwo = document.getElementById('password-msg-2');
const paragraphElThree = document.getElementById('password-msg-3');

passwordEl.addEventListener('keydown', function () {
	const passwordElValue = passwordEl.value;

	if (passwordElValue.length >= 8) {
		paragraphElOne.textContent = 'Password is 8 char long';
	} else {
		paragraphElOne.textContent = 'Password must be 8 char long';
	}

	if (validatePassword(passwordElValue).hasDigit) {
		paragraphElTwo.textContent = 'Password contain one digit';
	} else {
		paragraphElTwo.textContent = 'Password must be contain one digit';
	}

	if (validatePassword(passwordElValue).hasSymbol) {
		paragraphElThree.textContent = 'Password contain one Symbol';
	} else {
		paragraphElThree.textContent = 'Password must be contain one Symbol';
	}
});

function validatePassword(password) {
	const hasDigit = /\d/.test(password); // Checks for any number 0-9
	const hasSymbol = /^[A-Za-z0-9]/.test(password); // Checks for anything that is NOT a letter or number

	/\d/.test;

	return {
		hasSymbol,
		hasDigit
	};
}
