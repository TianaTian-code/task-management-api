// src/app.ts
import express from 'express';
import cors from 'cors';
import { createUsersRouter } from './modules/users/users.routes';
import { createTasksRouter } from './modules/tasks/tasks.routes';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.use('/api/users', createUsersRouter());
  app.use('/api/tasks', createTasksRouter());

  return app;
}
