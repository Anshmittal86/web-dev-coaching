const http = request('node:http');

const server = http.createServer(function (req, res) {
	console.log('Request received');

	res.writeHead(200, { 'Content-Type': 'text/plain' });
	res.end('Thanks for visiting our website!');
});

server.listen(3000, function () {
	console.log('Server is listening on port 3000');
});
