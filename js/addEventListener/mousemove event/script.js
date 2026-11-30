const boxEl = document.querySelector('.box');

boxEl.addEventListener('mouseenter', function () {
	boxEl.style.width = '350px';
	boxEl.style.height = '350px';
	boxEl.style.borderRadius = '50%';
});

boxEl.addEventListener('mouseleave', function () {
	boxEl.style.width = '150px';
	boxEl.style.height = '150px';
	boxEl.style.borderRadius = '0';
});
