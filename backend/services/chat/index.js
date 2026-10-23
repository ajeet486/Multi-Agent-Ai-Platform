import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import router from "./routes/chat.routes.js"
dotenv.config();

const app = express();
const port = process.env.PORT ;

app.use(express.json());


app.use("/",router)
connectDB();


app.get("/", (req, res) => {
  res.send("Hello from chat");
});



app.listen(port, () => {
  console.log(`chat started at ${port}`);
});

