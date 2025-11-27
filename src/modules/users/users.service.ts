// src/modules/users/users.service.ts
// import { AppDataSource } from '../../config/data-source';
// import { User } from '../../entities/User';
// // CRUD
// export class UsersService {
//   private repo = AppDataSource.getRepository(User);

//   async listUsers() {
//     return this.repo.find();
//   }

//   async getUserById(id: string) {
//     return this.repo.findOne({ where: { id } });
//   }
// }

import { AppDataSource } from '../../config/data-source';
import { User } from '../../entities/User';

export interface CreateUserDto {
  name: string;
  email: string;
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
}

export class UsersService {
  private repo = AppDataSource.getRepository(User);

  // R: 读全部
  async listUsers() {
    return this.repo.find();
  }

  // R: 按 id 读一个
  async getUserById(id: string) {
    return this.repo.findOneBy({ id });
  }

  // C: 创建
  async createUser(data: CreateUserDto) {
    // 1. 用 repo.create 先生成实体（只是 JS 对象，还没写入数据库）
    const user = this.repo.create(data);
    // 2. save 才是真正插入数据库
    return this.repo.save(user);
  }

  // U: 更新（部分字段）
  async updateUser(id: string, data: UpdateUserDto) {
    const user = await this.repo.findOneBy({ id });
    if (!user) {
      return null; // 让 controller 去决定返回 404
    }

    // merge = 把 data 里的字段合到已有的 user 上
    this.repo.merge(user, data);

    // save 会执行 UPDATE
    return this.repo.save(user);
  }

  // D: 删除
  async deleteUser(id: string): Promise<boolean> {
    const result = await this.repo.delete(id);
    // result.affected 表示有几行受影响
    return (result.affected ?? 0) > 0;
  }
}
