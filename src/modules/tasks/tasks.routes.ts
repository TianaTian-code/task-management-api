import { Router } from 'express';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';

export function createTasksRouter(): Router {
  const router = Router();

  const tasksService = new TasksService();
  const tasksController = new TasksController(tasksService);

  router.post('/', tasksController.createTask);
  router.get('/', tasksController.listTasks);
  router.get('/:id', tasksController.getTaskById);
  router.put('/:id', tasksController.updateTask);
  router.delete('/:id', tasksController.deleteTask);

  return router;
}

