import express from "express";
import dotenv from "dotenv";
import router from "./routes/agent.route.js";
 import connectDB from "./config/db.js";
// import router from "./routes/auth.route.js";
dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(express.json());


app.use("/",router)

app.get("/", (req, res) => {
  res.send("Hello from agent");
  
});



app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  connectDB()
});

