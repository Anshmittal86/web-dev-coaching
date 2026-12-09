### What is Client

Client is a device or software that requests data or a service.
For Example:- Mobile Phone, Web Browser, Laptop etc.

### What is server

Server is a computer or software that responds to requests and provides data or a service.

### What is HTTP

HTTP stands for Hyper Text Transfer Protocol. It is a set of rules that allows devices to send and receive information over the internet.

### What are HTTP Methods

HTTP Methods tell the server what action the client wants to perform.
For Example:- Getting, sending, updating or deleting information.

1. GET:- When the client wants to get some data from the server.
2. POST:- When the client wants to send some new data to the server.
3. PUT:- When the client wants to replace existing data completely with new data.
4. PATCH:- When the client wants to update only some part of the existing data.
5. DELETE:- When the client wants to delete some data from the server.

> Note:- As a beginner, the 5 methods above are enough for building most APIs. The methods below are also real HTTP methods, but they are used less often, so just knowing what they do is enough for now.

6. HEAD:- Same as GET, but the server sends back only the headers, not the actual data (body).
7. OPTIONS:- When the client wants to ask the server, "Which methods can I use on this URL?" The server replies with a list of allowed methods (for example GET, POST, DELETE) and sends no actual data. Browsers send this request automatically before some requests to check whether the server allows them (this is called a CORS preflight request).
8. CONNECT:- When the client wants to create a tunnel (connection) to the server, mostly used for HTTPS through a proxy.
9. TRACE:- When the client wants to see what its request looks like when it reaches the server. The server sends back the exact same request it received, like an echo. This helps with debugging, because the client can check whether anything in between (such as a proxy) changed the request. Most servers turn TRACE off for security reasons.

PUT vs PATCH:- PUT replaces the whole data, while PATCH changes only the fields that are sent.

### Status Code

Status code is a number which tells the what kind of response it is (Success, Error, Redirect)

- 1xx -> Info Response
- 2xx -> Success
- 3xx -> Redirect
- 4xx -> Client Error
- 5xx -> Server Error

Example:-
200: (OK)
201: (OK and created)
301: Redirect
400: Bad Request
404: Not Found
500: Server Error
