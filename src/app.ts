import express from "express";
import routes from "./routes/index.route";
import cookieParser from "cookie-parser";
import cors from "cors";

// Create Express app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(cookieParser());

// Routes
app.use("/api/v1", routes);

export default app;
