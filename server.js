const express = require("express");
const validate = require("./middleware");

const app = express();

app.use(express.json());

app.post("/", validate, (req, res) => {
  res.status(200).json({
    message: "data received"
  });
});

app.listen(3000, () => {
  console.log("Server Running");
});

app.get("/", (req, res) => {
  res.send("Server Running Successfully");
});