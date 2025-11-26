const endpoint = 'https://icanhazdadjoke.com/';
const headers = { 'Accept': 'text/plain' };

const getJoke = () => {
  return fetch('https://icanhazdadjoke.com/', { headers })
    .then(response => response.text());
}

const main = async () => {
  console.log('Start');

  getJoke()
    .then(joke => console.log('Promise 🤣:', joke))
    .catch(error => console.error('Error fetching joke with Promises:', error))
    .finally(() => {
      console.log('I always run this line regardless of success or failure.');
    });

  try {
    const joke = await getJoke();
    console.log('Async/Await 🤣:', joke);
  } catch(error) {
    console.error('Error fetching joke with Async/Await:', error);
    return;
  }

  console.log('End');
};

// Explanation:
// 1. 'Start' is logged first as it is a synchronous operation.
// 2. The getJoke function is called, which returns a Promise. The .then() method schedules the logging of the joke in the microtask queue.
// 3. The await keyword pauses the execution of the main function until the getJoke Promise resolves, allowing us to log the joke directly.
// 4. After the joke is logged using async/await, 'End' is logged as the final synchronous operation.
// 5. Finally, the Promise-based joke logging occurs after all synchronous code has executed.

document.querySelector('button').addEventListener('click', main);