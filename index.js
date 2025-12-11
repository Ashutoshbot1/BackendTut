import dotenv from "dotenv";
import CONNECT_DB from "./src/db/index.js";

dotenv.config({
  path: "./env",
});

CONNECT_DB();
