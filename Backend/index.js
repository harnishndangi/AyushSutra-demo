import express from "express";
import "dotenv/config";
import { connectDB } from "./libs/db.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is running");
});

app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on port http:${PORT}`);
});
