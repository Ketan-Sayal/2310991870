// logging_middleware/test.js

const Log = require("./logger");

(async () => {
  await Log(
    "backend",
    "error",
    "controller",
    "received string, expected bool"
  );

  
  await Log(
    "backend",
    "wrong_level",
    "controller",
    "this should fail"
  );
})();