const EventEmitter = require('node:events');

// Create your own class by extending EventEmitter (streams and http server work like this)
class Order extends EventEmitter {
	place(item) {
		console.log(`Placing order for ${item}...`);
		this.emit('placed', item);
	}

	ship(item) {
		this.emit('shipped', item);
	}
}

// Create an order instance
const order = new Order();

// Listen for Events
order.on('placed', (item) => console.log(`Order placed: ${item}`));
order.on('shipped', (item) => console.log(`Order shipped: ${item}`));

// Emit Events through class methods
order.place('Laptop'); // Logs: Placing order for Laptop... then Order placed: Laptop
order.ship('Laptop'); // Logs: Order shipped: Laptop
