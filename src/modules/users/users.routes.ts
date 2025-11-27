// src/modules/users/users.routes.ts
import { Router } from 'express';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

export function createUsersRouter(): Router {
  const router = Router();

  const usersService = new UsersService();
  const usersController = new UsersController(usersService);

  router.post('/', usersController.createUser);
  router.get('/', usersController.listUsers);
  router.get('/:id', usersController.getUserById);
  router.put('/:id', usersController.updateUser);
  router.delete('/:id', usersController.deleteUser);

  return router;
}
