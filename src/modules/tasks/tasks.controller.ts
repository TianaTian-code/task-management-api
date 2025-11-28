// src/modules/tasks/tasks.controller.ts
import { Request, Response } from 'express';
import { TasksService, CreateTaskDto, UpdateTaskDto } from './tasks.service';

export class TasksController {
  constructor(private tasksService: TasksService) {}

  // GET /api/tasks
  listTasks = async (_req: Request, res: Response) => {
    const tasks = await this.tasksService.listTasks();
    res.json(tasks); // 默认 200
  };

  // GET /api/tasks/:id
  getTaskById = async (req: Request, res: Response) => {
    const { id } = req.params; // string uuid
    if (!id) {
      return res.status(400).json({ error: 'Task id is required' });
    }

    const task = await this.tasksService.getTaskById(id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task); // 200
  };

  // POST /api/tasks
  createTask = async (req: Request, res: Response) => {
    const body = req.body as CreateTaskDto;

    if (!body.title) {
      return res.status(400).json({ error: 'title is required' });
    }

    const created = await this.tasksService.createTask(body);
    res.status(201).json(created); // 201 Created
  };

  // PUT /api/tasks/:id
  updateTask = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Task id is required' });
    }

    const body = req.body as UpdateTaskDto;
    const updated = await this.tasksService.updateTask(id, body);

    if (!updated) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(updated); // 200
  };

  // DELETE /api/tasks/:id
  deleteTask = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Task id is required' });
    }

    const ok = await this.tasksService.deleteTask(id);
    if (!ok) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.status(204).send(); // 204 No Content
  };
}
