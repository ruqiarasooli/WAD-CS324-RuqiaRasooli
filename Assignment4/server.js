import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import compareRouter from "./routes/compare.js";
import assessmentRouter from "./routes/assessment.js";
import resultsRouter from "./routes/results.js";
import exploreAdvisorRouter from "./routes/exploreAdvisor.js";

const app = express();

app.use(express.json());
app.use(express.static("public"));

// each member adds their own route here
app.use("/api/compare", compareRouter);
app.use("/api/assessment", assessmentRouter);
app.use("/api/results", resultsRouter);
app.use("/api/explore-advisor", exploreAdvisorRouter);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("connected to the database."))
  .catch((e) => console.error("Database connection error:", e));

// run locally only (Vercel runs the app itself)
if (!process.env.VERCEL) {
  app.listen(3000, () => console.log("Server running at http://localhost:3000"));
}

export default app;
