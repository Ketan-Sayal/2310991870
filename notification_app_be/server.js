const config = require("./config");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const notificationRoutes = require("./routes/notification");
app.use("/notifications", notificationRoutes);

app.get("/", (req, res) => {
  res.send("Backend running");
});

mongoose
  .connect(`${config.mongodb_uri}/notifications`)
  .then(() => {
    console.log("✅ DB Connected");
    app.listen(5000, () => console.log("Server running on port 5000"));
  })
  .catch((err) => console.log(err));