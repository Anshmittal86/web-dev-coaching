const http = require('node:http');

const server = http.createServer(function (req, res) {
	if (req.method === 'GET') {
		switch (req.url) {
			case '/':
				res.writeHead(200, { 'Content-Type': 'text/plain' });
				res.end('Welcome to the homepage!');
				break;
			case '/contact-us':
				res.writeHead(200, { 'Content-Type': 'text/plain' });
				res.end('Email: anshmittal977@gmail.com, Phone: +91 123-456-7890');
				break;
			case '/tweet':
				const tweet = [
					{ id: 1, content: 'Hello World!', author: 'John Doe' },
					{ id: 2, content: 'Node.js is awesome!', author: 'Jane Smith' }
				];
				res.writeHead(200, { 'Content-Type': 'application/json' });
				res.end(JSON.stringify(tweet));
				break;
			default:
				res.writeHead(404, { 'Content-Type': 'text/plain' });
				res.end('404 Not Found');
		}
	} else if (req.method === 'POST') {
		// const body = req.body; // Assuming you have a body parser middleware to parse the request body
		// DB operations to save the tweet would go here
		res.writeHead(200, { 'Content-Type': 'text/plain' });
		res.end('Tweet saved successfully!');
	} else {
		res.writeHead(405, { 'Content-Type': 'text/plain' });
		res.end('Method Not Allowed');
	}
});

server.listen(3000, function () {
	console.log('Server is listening on port 3000');
});
