import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Permission } from './entities/permission.entity.js';
import { CreatePermissionDto } from './dto/create-permission.dto.js';
import { UpdatePermissionDto } from './dto/update-permission.dto.js';

@Injectable()
export class PermissionService {
  constructor(
    @InjectRepository(Permission)
    private readonly permRepo: Repository<Permission>,
  ) { }

  async create(dto: CreatePermissionDto) {
    const code = `${dto.moduleKey}:${dto.actionKey}`;
    const perm = this.permRepo.create({
      ...dto,
      code,
    });
    return this.permRepo.save(perm);
  }

  async findAll() {
    return this.permRepo.find();
  }

  async findById(id: string) {
    return this.permRepo.findOneBy({ id });
  }

  async update(id: string, dto: UpdatePermissionDto) {
    const data: Partial<Permission> = { ...dto };
    // 如果修改了模块或者动作，重新生成code
    if (dto.moduleKey || dto.actionKey) {
      const old = await this.findById(id);
      const mk = dto.moduleKey ?? old?.moduleKey;
      const ak = dto.actionKey ?? old?.actionKey;
      data.code = `${mk}:${ak}`;
    }
    console.log('---->', data)
    if (Object.keys(data).length === 0) {
      return this.findById(id);
    }
    await this.permRepo.update(id, data);
    return this.findById(id);
  }

  async remove(id: string) {
    await this.permRepo.delete(id);
    return { success: true };
  }
}
