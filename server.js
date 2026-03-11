const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const taskRoutes = require("./routes/tasks");


const app = express();
app.use(cors());
app.use(express.json());

app.use("/tasks", taskRoutes);

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/todo_app")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB error:", err));

app.get("/", (req, res) => {
  res.send("Backend running");
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});
