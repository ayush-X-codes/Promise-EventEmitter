function asychronousRequest(args) {
  return new Promise((resolve, reject) => {
    if (!args) {
      return reject("Whoa! Something went wrong!");
    } else {
      return setTimeout(() => {
        resolve(
          { body: args + " " + Math.floor(Math.random() * 10) },
        );
      }, 1000);
    }
  });
}


asychronousRequest("First").then(data => {
  console.log("data is: ", data.body)
}).catch(error => {
  console.log(error)
}).finally(() => console.log("Operation completed"))

asychronousRequest("Second").then(data => {
  console.log("data is: ", data.body)
}).catch(error => {
  console.log(error)
}).finally(() => console.log("Operation completed"))


asychronousRequest(null).then(data => {
  console.log("data is: ", data.body)
}).catch(error => {
  console.log(error)
}).finally(() => console.log("Operation completed"))
