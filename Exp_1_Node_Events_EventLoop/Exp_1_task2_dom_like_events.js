const { EventEmitter } = require('node:events');

class DOMElement extends EventEmitter {
  addEventListener(event, callback) {
    this.on(event, callback);
  }

  removeEventListener(event, callback) {
    this.off(event, callback);
  }

  dispatchEvent(event, data) {
    return this.emit(event, data);
  }
}

const button = new DOMElement();
const form = new DOMElement();

const handleClick = ({ label }) => {
  console.log(`${label} button clicked.`);
};

button.addEventListener('click', handleClick);
button.addEventListener('hover', ({ label }) => {
  console.log(`Pointer hovering over the ${label} button.`);
});
form.addEventListener('submit', ({ name }) => {
  console.log(`Form submitted by ${name}.`);
});

button.dispatchEvent('click', { label: 'Save' });
button.dispatchEvent('hover', { label: 'Save' });

button.removeEventListener('click', handleClick);
console.log('Click listener removed; dispatching click again.');
button.dispatchEvent('click', { label: 'Save' });

form.dispatchEvent('submit', { name: 'Himanshu' });
