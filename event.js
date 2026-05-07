let listners = {};

function on(eventName, callback) {
  try {
    if (!eventName || !callback) {
      throw new Error("Event name and callback both are required");
    }
    if (!listners[eventName]) {
      listners[eventName] = [];
    }

    listners[eventName].push(callback);
  } catch (err) {
    console.error("Registering listner error: ", err);
  }
}

function greet() {
  return "have a nice day";
}

function hello() {
  return "Hello";
}

function sayMessage() {
  return "got to home";
}

function data() {
  return "data comming... ";
}
on("greet", greet);

on("greet", hello);

on("message", sayMessage);

on("data", data);

function emit(eventName) {
  try {
    if (!eventName) {
      throw new Error("Event name is required");
    }

    const eventKey = Object.keys(listners);

    if (!eventKey.includes(eventName)) {
      throw new Error("Event is not registered");
    }

    const listnerArr = listners[eventName];

    for (const func of listnerArr) {
      const result = func();
      console.log("result: ", result);
    }
  } catch (err) {
    console.error("Emitting error: ", err);
  }
}

// emit("message");

function off(eventName, callback) {
  try {
    if (!eventName || !callback) {
      throw new Error("Event name and callback both are required");
    }
    const funcArr = listners[eventName];

    const filterFunction = funcArr.filter((func) => func !== callback);

    listners[eventName] = filterFunction;
    console.log("new listners are: ", listners);
  } catch (err) {
    console.error("Removing listner error: ", err);
  }
}

off("data", data);

emit("data");
