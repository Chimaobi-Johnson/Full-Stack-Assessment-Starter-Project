import "dotenv/config";
import express from "express";
import cors from 'cors';
import { port } from './config/config.js';
import { authRouter } from './routes/auth.js';
import { tasksRouter } from './routes/tasks.js';
import { usersRouter } from './routes/users.js';
import { errorHandler } from './middleware/errors.js';

import cors from "cors";
import { tasksRouter } from "./tasks.js";
const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/api/tasks", tasksRouter);
app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
// TODO (Senior): Mount authentication and user-task routes here.
app.use((req, res) => res.status(404).json({ error: "Route not found" }));
app.use(errorHandler);

const port = Number(process.env.PORT || 3001);
if (process.env.NODE_ENV !== "test")
  app.listen(port, () => console.log(`Backend listening on ${port}`));
export default app;

