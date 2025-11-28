import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from '../entities/User';
import { Task } from '../entities/Task';
import { Project } from '../entities/Project';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5433,
  username: 'postgres',
  password: 'postgres',
  database: 'practice_db',
  synchronize: false,   // ⭐ 生成 migration 必须关掉同步
  entities: [User, Task, Project],
  migrations: ['src/migrations/*.ts'],
});
