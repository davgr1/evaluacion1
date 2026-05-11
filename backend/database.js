import mongoose from "mongoose";
import { config } from "./config.js";

mongoose.connection(config.db.URI);

const connection = mongoose.connection;

connection.once("open", ()=> {
    console.log("DB is connected");
});

connection.on("disconnected", (error)=> {
    console.log("DB is disconnected" + error);
});

connection.on("errir", (error) => {
    console.log("error found" + error);
});