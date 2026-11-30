const btnEl = document.getElementById('submit');

function getDataUsingPromise() {
	fetch('sample.txt')
		.then((response) => {
			// if (response.ok) {
			// 	return response.text();
			// } else {
			// 	throw new Error(`File not Found: ${response.status}`);
			// }

			if (!response.ok) {
				throw new Error(`File not Found: ${response.status}`);
			}
			return response.text();
		})
		.then((data) => console.log(data))
		.catch((error) => console.log(`Error: ${error.message}`));
}

async function getDataUsingAsyncAwait() {
	try {
		const response = await fetch('sample.txt');
		if (!response.ok) {
			throw new Error(`File not Found: ${response.status}`);
		}
		const data = await response.text();
		console.log(data);
	} catch (error) {
		console.log(`Error: ${error.message}`);
	}
}

function getDataFromJsonUsingPromise() {
	fetch('./data.json')
		.then((response) => {
			if (!response.ok) {
				throw new Error(`File not Found: ${response.status}`);
			}
			return response.json();
		})
		.then((data) => console.log(data))
		.catch((error) => console.log(`Error: ${error.message}`));
}

async function getDataFromJsonUsingAsyncAwait() {
	try {
		const response = await fetch('./data.json');
		if (!response.ok) {
			throw new Error(`File not Found: ${response.status}`);
		}
		const data = await response.json();
		console.log(data);
	} catch (error) {
		console.log(`Error: ${error.message}`);
	}
}

function getDataFromAPIUsingPromise() {
	fetch('https://jsonplaceholder.typicode.com/posts/1')
		.then((response) => {
			if (!response.ok) {
				throw new Error(`File not Found: ${response.status}`);
			}
			return response.json();
		})
		.then((data) => {
			const paraEl = document.getElementById('para');
			paraEl.textContent = data.title;
		})
		.catch((error) => console.log(`Error: ${error.message}`));
}

async function getDataFromAPIUsingAsyncAwait() {
	try {
		const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
		if (!response.ok) {
			throw new Error(`File not Found: ${response.status}`);
		}
		const data = await response.json();
		console.log(data);
	} catch (error) {
		console.log(`Error: ${error.message}`);
	}
}

// Post Data to an API
// Usin Promise

function postDataUsingPromise() {
	const newPost = {
		title: 'My first post',
		body: 'Learning the fetch API',
		userId: 1
	};

	fetch('https://jsonplaceholder.typicode.com/posts', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(newPost) // Object ---> JSON String
	})
		.then(function (response) {
			if (!response.ok) {
				throw new Error('Request failed: ' + response.status);
			}
			return response.json();
		})
		.then(function (result) {
			console.log('Created: ', result);
		})
		.catch(function (error) {
			console.log('Error: ', error.message);
		});
}

async function postUsingAsyncAndAwait() {
	const newPost = {
		title: 'My first post',
		body: 'Learning the fetch API',
		userId: 1
	};

	const options = {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(newPost)
	};

	try {
		const response = await fetch('https://jsonplaceholder.typicode.com/posts', options);
		if (!response.ok) throw new Error('Request failed: ' + response.status);
		const result = await response.json();
		console.log('Created: ', result);
	} catch (error) {
		console.log('Error: ', error.message);
	}
}

//POST From Data to an API
function postFormDataUsingPromise() {
	const formEl = document.getElementById('myForm');

	formEl.addEventListener('submit', function (event) {
		event.preventDefault();

		const formData = new FormData(formEl);
		formData.append('userId', 1);

		fetch('https://jsonplaceholder.typicode.com/posts', {
			method: 'POST',
			body: formData // no-content-type header needed and No Stringify needed
		})
			.then(function (response) {
				if (!response.ok) {
					throw new Error('Request failed: ' + response.status);
				}
				return response.json();
			})
			.then(function (result) {
				console.log('Form Sent: ', result);
			})
			.catch(function (error) {
				console.log('Error: ', error.message);
			});
	});
}

function postFormDataUsingAsyncAndAwait() {
	const formEl = document.getElementById('myForm');

	formEl.addEventListener('submit', async function (event) {
		event.preventDefault();

		const formData = new FormData(formEl);
		formData.append('userId', 1);

		const options = {
			method: 'POST',
			body: formData
		};

		try {
			const response = await fetch('https://jsonplaceholder.typicode.com/posts', options);
			if (!response.ok) throw new Error('Request Failed: ', response.status);
			const result = await response.json();
			console.log(result);
		} catch (error) {
			console.log('Error: ', error.message);
		}
	});
}

postFormDataUsingAsyncAndAwait();

btnEl.addEventListener('click', postUsingAsyncAndAwait);
