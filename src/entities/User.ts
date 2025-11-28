// src/entities/User.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,           // 🔹 新增这个
} from 'typeorm';
import { Project } from './Project'; // 🔹 新增
import { Task } from './Task';       // 🔹 新增

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column()
  email!: string;

  @Column()
  password!: string;

  // 🔻 新增：一个用户可以拥有多个项目
  @OneToMany(() => Project, (project) => project.owner)
  ownedProjects!: Project[];

  // 🔻 新增：一个用户可以被分配多个任务
  @OneToMany(() => Task, (task) => task.assignee)
  tasks!: Task[];
}
