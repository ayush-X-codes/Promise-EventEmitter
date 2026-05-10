console.log("running...");
const myPromise = new Promise((resolve, reject) => {
  const success = false;

  if (success) {
    resolve("Operation is succesfull");
  } else {
    reject("Something went wrong");
  }
});

console.log(myPromise);

console.log("start");

setTimeout(() => {
  console.log("Timer function runs");
}, 1000);

console.log("End");

function loginUser(callback) {
  setTimeout(() => {
    console.log("User login successfully");
    callback();
  }, 1000);
}

function loadUserProfile(name, callback) {
  setTimeout(() => {
    console.log(`User profile is ${name}`);
    callback();
  }, 2000);
}

function dashboard() {
  setTimeout(() => {
    console.log("dashbaord loaded");
  }, 3000);
}

loginUser(() => {
  loadUserProfile("bob", () => {
    dashboard();
  });
});

function pyramidOfDoom() {
  setTimeout(() => {
    console.log(1);
    setTimeout(() => {
      console.log(2);
      setTimeout(() => {
        console.log(3);
      }, 500);
    }, 2000);
  }, 1000);
}

// pyramidOfDoom();

function asynchronusRequest(args, callback) {
  if (!args) {
    return callback(new Error("Whoa! Something went wrong!"));
  } else {
    return setTimeout(() => {
      callback(null, { body: args + " " + Math.floor(Math.random() * 10) });
    }, 500);
  }
}

function callbackHell() {
  asynchronusRequest("First", function first(error, request) {
    if (error) {
      console.log(error);
      return;
    }

    console.log(request.body);

    asynchronusRequest("Second", function second(error, request) {
      if (error) {
        console.log(error);
        return;
      }

      console.log(request.body);

      asynchronusRequest(null, function third(error, request) {
        if (error) {
          console.log(error);
          return;
        }

        console.log(request.body);
      });
    });
  });
}

// callbackHell();

const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("resolving an asychronous request!");
  }, 2000);
});

console.log(promise);

promise
  .then((firstResponse) => {
    return firstResponse + " Add chaining!";
  })
  .then((secondResponse) => {
    console.log(secondResponse);
  });

