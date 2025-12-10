import express from "express";
import dotenv from "dotenv";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello Ashutosh");
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`);
});
