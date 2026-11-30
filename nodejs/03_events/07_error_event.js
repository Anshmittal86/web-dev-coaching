const EventEmitter = require('node:events');

// Create an emitter instance
const eventEmitter = new EventEmitter();

// Handle errors safely (prevents Node.js from crashing)
eventEmitter.on('error', (err) => console.log(`Error caught: ${err.message}`));

// Emit Events
eventEmitter.emit('error', new Error('Something went wrong')); // Handled gracefully

// Without an error listener Node.js crashes (uncomment to try)
// const unsafeEmitter = new EventEmitter();
// unsafeEmitter.emit('error', new Error('Boom')); // Throws: Error: Boom
