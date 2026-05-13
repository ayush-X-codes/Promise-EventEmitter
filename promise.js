// function asychronousRequest(args) {
//   return new Promise((resolve, reject) => {
//     if (!args) {
//       return reject("Whoa! Something went wrong!");
//     } else {
//       return setTimeout(() => {
//         resolve({ body: args + " " + Math.floor(Math.random() * 10) });
//       }, 1000);
//     }
//   });
// }

// asychronousRequest("First")
//   .then((data) => {
//     console.log("data is: ", data.body);
//   })
//   .catch((error) => {
//     console.log(error);
//   })
//   .finally(() => console.log("Operation completed"));

// asychronousRequest("Second")
//   .then((data) => {
//     console.log("data is: ", data.body);
//   })
//   .catch((error) => {
//     console.log(error);
//   })
//   .finally(() => console.log("Operation completed"));

// asychronousRequest(null)
//   .then((data) => {
//     console.log("data is: ", data.body);
//   })
//   .catch((error) => {
//     console.log(error);
//   })
//   .finally(() => console.log("Operation completed"));

Promise.prototype.thenMethod = function (callback) {
  if (this.state === "pending") {
    this.callbacks.push(callback);
    console.log("stored callback is: ", this.callback);
  } else if (this.state === "fulfilled") {
    for (const func of this.callbacks) {
      console.log("all func is: ", func);
    }
  }
};

function Promise(executor) {
  this.state = "pending";
  this.result = undefined;
  this.callbacks = [];

  const resolve = (value) => {
    if (this.state === "pending") {
      this.state = "fulfilled";
      this.result = value;
    }
  };

  function reject(error) {
    return error;
  }

  executor(resolve, reject);
}

const myPromise = new Promise((resolve, reject) => {
  let success = true;

  if (success) {
    resolve(
      setTimeout(() => {
        console.log(1);
      }, 1000),
    );
  } else {
    reject("Something went wrong");
  }
});

myPromise.thenMethod((data) => {
  console.log("store data is: ", data);
});

console.log(myPromise);
