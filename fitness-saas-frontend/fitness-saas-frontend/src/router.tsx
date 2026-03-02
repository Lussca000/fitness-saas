import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./auth/ProtectedRoute";
import { AppShell } from "./components/AppShell";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Workouts from "./pages/Workouts";
import WorkoutDetail from "./pages/WorkoutDetail";
import History from "./pages/History";

export const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/app/dashboard" replace /> },

  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },

  {
    path: "/app",
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppShell />,
        children: [
          { path: "dashboard", element: <Dashboard /> },
          { path: "workouts", element: <Workouts /> },
          { path: "workouts/:id", element: <WorkoutDetail /> },
          { path: "history", element: <History /> },
        ],
      },
    ],
  },

  // opcional: fallback
  { path: "*", element: <Navigate to="/" replace /> },
]);
