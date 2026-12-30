const fs = require('node:fs');

console.log('Synchronous: script start');

process.nextTick(() => {
  console.log('process.nextTick: top level');
});

Promise.resolve().then(() => {
  console.log('Promise.then: top level');
});

setTimeout(() => {
  console.log('setTimeout: top level');
}, 0);

setImmediate(() => {
  console.log('setImmediate: top level');
});

fs.readFile(__filename, () => {
  console.log('I/O callback: fs.readFile');

  process.nextTick(() => {
    console.log('process.nextTick: inside I/O callback');
  });

  Promise.resolve().then(() => {
    console.log('Promise.then: inside I/O callback');
  });

  setTimeout(() => {
    console.log('setTimeout: inside I/O callback');
  }, 0);

  setImmediate(() => {
    console.log('setImmediate: inside I/O callback');
  });
});

console.log('Synchronous: script end');
