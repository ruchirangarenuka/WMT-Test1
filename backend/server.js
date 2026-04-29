import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import itemRoutes from "./routes/itemRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Item Manager API is running..." });
});

app.use("/api/items", itemRoutes);

const PORT = process.env.PORT || 5000;

// Use in-memory storage for testing (no MongoDB required)
global.items = [];

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});