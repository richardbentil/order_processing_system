import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectToDatabase } from "./config/database.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());


app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        service: "order-processing-api",
        timestamp: new Date().toISOString(),
    });
});

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectToDatabase();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Error starting the server:", error);
        process.exit(1);
    }
}

startServer();