// src/modules/tasks/tasks.service.ts
import { AppDataSource } from '../../config/data-source';
import { Task } from '../../entities/Task';

export interface CreateTaskDto {
  title: string;
  description?: string;
  // 以后可以加: projectId, status 等等
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  // 以后可以加: status?: 'todo' | 'doing' | 'done'
}

export class TasksService {
  private repo = AppDataSource.getRepository(Task);

  // R: 列出所有任务
  async listTasks() {
    return this.repo.find();
  }

  // R: 按 id 查询一个任务（id 是 string，因为是 uuid）
  async getTaskById(id: string) {
    return this.repo.findOneBy({ id });
  }

  // C: 创建任务
  async createTask(data: CreateTaskDto) {
    const task = this.repo.create(data); // 只是在内存里创建实体
    return this.repo.save(task);         // 真正写入数据库
  }

  // U: 更新任务
  async updateTask(id: string, data: UpdateTaskDto) {
    const task = await this.repo.findOneBy({ id });
    if (!task) {
      return null; // Controller 决定返回 404
    }

    this.repo.merge(task, data); // 把 data 合并进原来的 task
    return this.repo.save(task); // 执行 UPDATE
  }

  // D: 删除任务
  async deleteTask(id: string): Promise<boolean> {
    const result = await this.repo.delete(id);
    return (result.affected ?? 0) > 0;
  }
}
