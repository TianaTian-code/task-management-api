// src/modules/users/users.controller.ts
import { Request, Response } from 'express';
import { UsersService, CreateUserDto, UpdateUserDto } from './users.service';

export class UsersController {
  constructor(private usersService: UsersService) {}

  // GET /users
  listUsers = async (_req: Request, res: Response) => {
    const users = await this.usersService.listUsers();
    res.json(users);
  };

  // GET /users/:id
  getUserById = async (req: Request, res: Response) => {
    const { id } = req.params;      

    if (!id) {
      return res.status(400).json({ error: 'User id is required' });
    }

    const user = await this.usersService.getUserById(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  };

  // POST /users
  createUser = async (req: Request, res: Response) => {
    const body = req.body as CreateUserDto;

    if (!body.name || !body.email) {
      return res.status(400).json({ error: 'name and email are required' });
    }

    const created = await this.usersService.createUser(body);
    res.status(201).json(created);
  };

  // PUT /users/:id
  updateUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'User id is required' });
    }

    const body = req.body as UpdateUserDto;
    const updated = await this.usersService.updateUser(id, body);

    if (!updated) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(updated);
  };

  // DELETE /users/:id
  deleteUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'User id is required' });
    }

    const ok = await this.usersService.deleteUser(id);
    if (!ok) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(204).send();
  };
}
