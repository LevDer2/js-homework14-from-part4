// ! Task 1

function delayedPromise(value, delay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(`Value: ${value}, Delay: ${delay}`);
    }, delay);
  });
}

const randomPromises = [
  delayedPromise("Promise Finished!", 1200),
  delayedPromise("Promise Finished!", 2400),
  delayedPromise("Promise Finished!", 200),
  delayedPromise("Promise Finished!", 2900),
  delayedPromise("Promise Finished!", 1290),
];

Promise.all(randomPromises).then((results) => {
  console.log(results);
});

// ! Task 2

const randomDelay = (value) => {
  const delay = Math.floor(Math.random() * (5000 - 1000) + 1000);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(`Value: ${value} Time: ${delay}`);
    }, delay);
  });
};

const secondRandomPromises = [
  randomDelay("Promise 1"),
  randomDelay("Promise 2"),
  randomDelay("Promise 3"),
  randomDelay("Promise 4"),
  randomDelay("Promise 5"),
];
Promise.race(secondRandomPromises).then((results) => {
  console.log(`In race win: ${results}`);
});
