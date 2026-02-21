const connectDB = require("./config/db");
const express = require("express");
const usersRoutes = require("./routes/users");
const cors = require("cors");

const app = express();
const PORT = 5000;


// Middleware - MUST be before routes
app.use(cors({
  origin: "http://localhost:3000" // Next.js port
}));
app.use(express.json());

// route
app.get("/", (req, res) => {
  res.send("Node.js backend is running 🚀");
});
app.use("/users", usersRoutes);


connectDB();



// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
