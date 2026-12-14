const http = require('node:http');

const server = http.createServer(function (req, res) {
	const method = req.method;
	const url = req.url;
	const headers = req.headers;

	/* res.writeHead set the status code and response headers in one call.
	After it, they are locked and can't be changed (unlike res.statusCode / res.setHeader, which only set them) */
	// res.writeHead(200, { 'Content-Type': 'text/plain' });

	// console.log(`Received request: ${method} ${url}`);
	// console.log(`Headers: ${JSON.stringify(headers)}`);

	// res.end sends the response to the client and closes the connection. It can be called only once per request.
	// res.end(`Hello World\nMethod: ${method}\nURL: ${url}\nHeaders: ${JSON.stringify(headers)}`);

	// You can also handle different routes using switch case
	switch (url) {
		case '/':
			// res.writeHead(200, { 'Content-Type': 'text/plain' });
			// res.statusCode = 200;
			// res.setHeader('Content-Type', 'text/plain');
			res.end('Welcome to the homepage!');
			break;
		case '/contact-us':
			res.writeHead(200, { 'Content-Type': 'text/plain' });
			res.end('Email: anshmittal977@gmail.com, Phone: +91 123-456-7890');
			break;
		case '/about':
			res.writeHead(200, { 'Content-Type': 'text/plain' });
			res.end('This is the about page.');
			break;
		default:
			res.writeHead(200, { 'Content-Type': 'text/plain' });
			res.end('404 Not Found');
	}
});

server.listen(3000, function () {
	console.log('Server is listening on port 3000');
});
