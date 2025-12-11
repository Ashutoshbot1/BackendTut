import mongoose from "mongoose";
import { DB_NAME } from "../consts.js";

const CONNECT_DB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log(
      "MongoDB Connected!! DB HOST :",
      connectionInstance.connection.host
    );
  } catch (error) {
    console.log("MongoDB commection error: ", error);
    process.exit(1);
  }
};

export default CONNECT_DB;
