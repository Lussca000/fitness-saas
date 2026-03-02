import express from "express";
import healthRoutes from "./routes/health.routes";
import userRoutes from "./routes/user.routes";
import authRoutes from "./routes/auth.routes";
import workoutRoutes from "./routes/workouts.routes";
import completionsRoutes from "./routes/completions.routes";
import "./database/connection";
import dashboardRoutes from "./routes/dashboard.routes";
import cors from "cors";

// servidor express e configuração das rotas

const app = express();
app.use(express.json());
app.use(cors());

app.use(healthRoutes);
app.use(userRoutes);
app.use("/workouts", workoutRoutes);
app.use("/auth", authRoutes);
app.use(completionsRoutes);
app.use("/users", userRoutes);
app.use(dashboardRoutes);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
