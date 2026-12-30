const { EventEmitter } = require('node:events');

class MyEmitter extends EventEmitter {}

const emitter = new MyEmitter();

emitter.on('greet', (name) => {
  console.log(`Hello, ${name}! Welcome to the Node.js Events experiment.`);
});

emitter.on('exit', () => {
  console.log('The application is exiting cleanly.');
});

emitter.emit('greet', 'Himanshu');
emitter.emit('exit');
