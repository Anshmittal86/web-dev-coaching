const EventEmitter = require('node:events');

// Create an emitter instance
const eventEmitter = new EventEmitter();

// Listen for Event
eventEmitter.on('greet', () => console.log(`Hello How are you!`));

// Emit Events
eventEmitter.emit('greet'); // Logs: Hello How are you!

// Emit an event with no listener
eventEmitter.emit('unknownEvent'); // Ignored (nothing logs)
