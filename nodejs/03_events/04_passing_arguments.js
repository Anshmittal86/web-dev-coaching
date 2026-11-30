const EventEmitter = require('node:events');

// Create an emitter instance
const eventEmitter = new EventEmitter();

// Passing arguments to an event listener
eventEmitter.on('welcome', (name, course) => console.log(`Welcome ${name} to ${course}!`));

// Passing an object as an argument (useful for a lot of data)
eventEmitter.on('order', ({ id, item, qty }) => console.log(`Order #${id}: ${qty} x ${item}`));

// Emit Events
eventEmitter.emit('welcome', 'Aarav', 'Node.js'); // Logs: Welcome Aarav to Node.js!
eventEmitter.emit('order', { id: 101, item: 'Coffee', qty: 2 }); // Logs: Order #101: 2 x Coffee
