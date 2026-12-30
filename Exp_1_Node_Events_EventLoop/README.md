# Experiment 1: Node.js Events & Event Loop

This project demonstrates Node.js event emitters, DOM-like event methods, and event loop scheduling using only Node.js built-in modules.

## Run the tasks

From this directory, run:

```bash
node Exp_1_task1_custom_event_emitter.js
node Exp_1_task2_dom_like_events.js
node Exp_1_task3_event_loop_visualization.js
```

Or use the package scripts:

```bash
npm run task1
npm run task2
npm run task3
```

## Task 1 output

```text
Hello, Himanshu! Welcome to the Node.js Events experiment.
The application is exiting cleanly.
```

## Task 2 output

```text
Save button clicked.
Pointer hovering over the Save button.
Click listener removed; dispatching click again.
Form submitted by Himanshu.
```

## Task 3 output

```text
Synchronous: script start
Synchronous: script end
process.nextTick: top level
Promise.then: top level
setTimeout: top level
setImmediate: top level
I/O callback: fs.readFile
process.nextTick: inside I/O callback
Promise.then: inside I/O callback
setImmediate: inside I/O callback
setTimeout: inside I/O callback
```

### Why Task 3 prints in this order

Synchronous statements run before Node.js processes queued callbacks. After the current JavaScript stack finishes, Node drains `process.nextTick()` callbacks before Promise microtasks. In this run, the top-level zero-delay timer ran before the top-level immediate; their relative order when scheduled from the main module is not guaranteed and can vary by Node.js version and timing. The `fs.readFile` callback runs when its I/O completes. Within that callback, `process.nextTick()` and Promise callbacks are drained before the event loop continues; an immediate scheduled from an I/O callback runs in the check phase before the zero-delay timer scheduled there.

## Captured terminal output

`Exp_1_output.txt` contains the combined output captured by running all three requested `node` commands in sequence.
