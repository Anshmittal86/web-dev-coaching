const inputEl = document.querySelector('.text-input');

inputEl.addEventListener('keypress', function () {
	console.log('Hello');
});

inputEl.addEventListener('keydown', function () {
	console.log('keydown is happened...');
});

inputEl.addEventListener('keyup', function () {
	console.log('keyup is happened...');
});
