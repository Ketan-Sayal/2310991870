const axios = require("axios");

const allowedStacks = ["backend", "frontend"];
const allowedLevels = ["debug", "info", "warn", "error", "fatal"];
const allowedPackages = ["cache", "controller", "cron_job", "db", "domain"];

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJrZXRhbkBnbWFpbC5jb20iLCJleHAiOjE3Nzc5NjMwOTcsImlhdCI6MTc3Nzk2MjE5NywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjM2ZWI0NzBjLTE5ZDEtNDQyZi1hMGFhLTA0NWViYTgwZGRkNiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImtldGFuIHNheWFsIiwic3ViIjoiZWU0YTdiMjYtMjBkOC00M2RhLTg0NDAtYmRmOGY3ZTM0YTVhIn0sImVtYWlsIjoia2V0YW5AZ21haWwuY29tIiwibmFtZSI6ImtldGFuIHNheWFsIiwicm9sbE5vIjoiMjMxMDk5MTg3MCIsImFjY2Vzc0NvZGUiOiJFWGZ2RHAiLCJjbGllbnRJRCI6ImVlNGE3YjI2LTIwZDgtNDNkYS04NDQwLWJkZjhmN2UzNGE1YSIsImNsaWVudFNlY3JldCI6ImhzcUdURHduYmRNYUdoblEifQ.hlV9QH_PBNhM_4NbRT7vTnO1ZQXY5Z3lkD4A6Dlyoag";

const Log = async (stack, level, pkg, message) => {
  try {
    // validations
    if (!allowedStacks.includes(stack)) {
      throw new Error("Invalid stack value");
    }

    if (!allowedLevels.includes(level)) {
      throw new Error("Invalid level value");
    }

    if (!allowedPackages.includes(pkg)) {
      throw new Error("Invalid package value");
    }

    if (typeof message !== "string") {
      throw new Error("Message must be string");
    }

    // ✅ API call WITH TOKEN
    const response = await axios.post(
      "http://20.207.122.201/evaluation-service/logs",
      {
        stack,
        level,
        package: pkg,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );

    console.log("✅ Log success:", response.data);
  } catch (err) {
    console.error(
      "❌ Logging error:",
      err.response?.data || err.message
    );
  }
};

module.exports = Log;