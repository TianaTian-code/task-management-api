// src/entities/Task.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './User';
import { Project } from './Project';

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id!: string; // ← !

  @Column({ length: 255 })
  title!: string; // ← !

  @Column({ type: 'text', nullable: true })
  description?: string;

  // @Column({ default: 'pending' })
  // status!: string; // ← !

  @ManyToOne(() => Project, (project) => project.tasks, { nullable: true })
  project?: Project;

  @ManyToOne(() => User, (user) => user.tasks, { nullable: true })
  assignee?: User;

  @CreateDateColumn()
  createdAt!: Date; // ← !

  @UpdateDateColumn()
  updatedAt!: Date; // ← !
}
