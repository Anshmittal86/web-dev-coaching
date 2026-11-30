const EventEmitter = require('node:events');

// Create an emitter instance
const eventEmitter = new EventEmitter();

// Removing a specific listener (requires a named function)
const goodbyeListener = () => console.log(`Goodbye!`);
eventEmitter.on('leave', goodbyeListener);

eventEmitter.emit('leave'); // Runs Goodbye!
eventEmitter.off('leave', goodbyeListener); // Removes the listener
eventEmitter.emit('leave'); // Ignored (nothing logs)

// Removing all listeners of an event
eventEmitter.on('tick', () => console.log(`Tick A`));
eventEmitter.on('tick', () => console.log(`Tick B`));

eventEmitter.removeAllListeners('tick'); // Removes Tick A and Tick B
eventEmitter.emit('tick'); // Ignored (nothing logs)
