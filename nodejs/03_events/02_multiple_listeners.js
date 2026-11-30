const EventEmitter = require('node:events');

// Create an emitter instance
const eventEmitter = new EventEmitter();

// Attach multiple listeners to the same event (runs in the order they are added)
eventEmitter.on('sayHello', () => console.log(`Listener 1: Hello`));
eventEmitter.on('sayHello', () => console.log(`Listener 2: Hello again`));

// Add a listener to the front of the queue
eventEmitter.prependListener('sayHello', () => console.log(`Listener 0: I run first`));

// Emit Events
eventEmitter.emit('sayHello'); // Runs Listener 0, 1 and 2
