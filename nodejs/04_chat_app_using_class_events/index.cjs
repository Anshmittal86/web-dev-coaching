const ChatRoom = require('./chatRoom.cjs');

const chat = new ChatRoom();

chat.on('join', (user) => {
	console.log(`${user} has joined the chat`);
});

chat.on('message', (user, message) => {
	console.log(`${user}: ${message}`);
});

chat.on('leave', (user) => {
	console.log(`${user} has left the chat`);
});

// Simulation the chat

chat.join('Aman');
chat.join('Anshul');

chat.sendMessage('Aman', 'Hey Anshul, How are you');
chat.sendMessage('Anshul', 'Hey Aman, How are you');

chat.leave('Aman');
chat.sendMessage('Aman', 'this message wont be sent');
