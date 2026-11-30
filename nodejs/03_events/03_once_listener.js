const EventEmitter = require('node:events');

// Create an emitter instance
const eventEmitter = new EventEmitter();

// Listen only one time for a specific event
eventEmitter.once('greetOnce', () => console.log(`Nice to meet you!`));

// Emit Events
eventEmitter.emit('greetOnce'); // Runs and logs: Nice to meet you!
eventEmitter.emit('greetOnce'); // Ignored (nothing logs)
