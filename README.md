# JS Basics

Here are a few common under-the-hood features that can be tricksy. Clone this repo and open the html pages in a browser to try them out. Watch for console logs in your browser dev tools.

## Event Bubbling vs Capture

### Bubbling

Events bubble up by default. This means that you can handle an event first from the place it was clicked then you might opt to handle the event as it bubbles up through the DOM.

### Capturing

You have to opt into capturing. The only way to do that is to use `addEventListener` and in the third argument pass `true`.

```js
someElement.addEventListener('click', handler, true)
```

## The Javascript Call Stack

You don't generally need to worry about this very often. However, there are two queues, the Microtask and Macrotask Queues. Micro is prioritized over Macro, so items in the Micro queue will go first. In this example the Promise goes in the Micro queue and the setTimeout goes in the Macro queue.

You're most likely to see this on exams and interview questions. Rarely seen in practice.

## Promises vs Async-Await

Asynchronous code can be implemented using two strategies in Javascript, using Promises or using Async-Await. There are few scenarios where they should be mixed and matched - if you're just setting out learning about these two approaches, then keep them separate as a rule of thumb. Do no use both in the same class, module, or function.

### Promises

Promises are method chains used to invoke the async action and each sequential method in the method chain is handling or unboxing the response from the initial request.

- `then`: handles the happy path. The Argument passed into `then` is the return value of the previously executed function.
- `catch`: this function is invoked if any errors are encountered on the happy path. You can put one of these at the end of many `then`s and it will service all of them.
- `finally`: this function is always invoked regardless of success or failure.

### Async-Await

The advantage of Async-Await is that it can be easier to write. It can be written and read easily from top to bottom because `await` will block the execution path until the async process has resolved.

If you use `await` you **MUST** mark the containing function with `async`. If you forget one of these, then it won't work.
