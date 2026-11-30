const EventEmitter = require('node:events');

// Create an emitter instance
const eventEmitter = new EventEmitter();

// Listen for Events
eventEmitter.on('sayHello', () => console.log(`Hello`));
eventEmitter.on('sayHello', () => console.log(`Hello`));
eventEmitter.on('greet', () => console.log(`Hi`));

console.log('Listener Count');
console.log(eventEmitter.listenerCount('sayHello')); // Logs: 2

console.log('Event Names');
console.log(eventEmitter.eventNames()); // Logs: [ 'sayHello', 'greet' ]

console.log('Listeners of an Event');
console.log(eventEmitter.listeners('greet')); // Logs: [ [Function (anonymous)] ]

// Node warns if one event has more than 10 listeners (possible memory leak)
console.log('Max Listeners');
console.log(eventEmitter.getMaxListeners()); // Logs: 10
eventEmitter.setMaxListeners(20); // Increase the limit
