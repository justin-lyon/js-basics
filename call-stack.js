const main = () => {
  console.log('Start');

  setTimeout(() => {
    console.log('Timeout');
  }, 0);

  Promise.resolve()
    .then(() => {
      console.log('Promise');
    });

  console.log('End');
};

document.querySelector('button').addEventListener('click', main);

// Start
// End
// Promise
// Timeout

// Explanation:
// 1. 'Start' is logged first as it is a synchronous operation.
// 2. The setTimeout callback is scheduled to run after 0 milliseconds, but it goes to the macrotask queue.
// 3. The Promise resolution is scheduled to run next in the microtask queue.
// 4. 'End' is logged next as it is also a synchronous operation.
// 5. The microtask queue is processed next, so 'Promise' is logged.
// 6. Finally, the macrotask queue is processed, and 'Timeout' is logged.
