require("dotenv").config();
const express = require("express");
const connectToDatabase = require("./database");
const authRoutes = require("./routes/authRoutes");
const protectedRoutes = require("./routes/protectedRoutes");
const app = express();
const port = process.env.PORT || 5000;

connectToDatabase();

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/protected", protectedRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
