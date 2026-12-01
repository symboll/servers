// src/role/role.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Role } from './entities/role.entity.js';
import { Permission } from '../permission/entities/permission.entity.js';
import { CreateRoleDto } from './dto/create-role.dto.js';
import { UpdateRoleDto } from './dto/update-role.dto.js';

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepo: Repository<Role>,
    @InjectRepository(Permission)
    private readonly permRepo: Repository<Permission>,
  ) {}

  async create(dto: CreateRoleDto) {
    const role = this.roleRepo.create({
      key: dto.key,
      name: dto.name,
      remark: dto.remark,
    });
    if (dto.permissionIds?.length) {
      role.permissions = await this.permRepo.findBy({
        id: In(dto.permissionIds)
      });
    }
    return this.roleRepo.save(role);
  }

  async findAll() {
    return this.roleRepo.find({
      relations: {
        permissions: true
      }
    });
  }

  async findOne(id: string) {
    return this.roleRepo.findOne({
      where: { id },
      relations: {
        permissions: true
      }
    });
  }

  async update(id: string, dto: UpdateRoleDto) {
    const role = await this.roleRepo.findOneBy({ id });
    if (!role) return null;

    Object.assign(role, dto);
    // 如果传了权限id，重新覆盖权限
    if (dto.permissionIds) {
      role.permissions = dto.permissionIds.length
        ? await this.permRepo.findBy({ id: In(dto.permissionIds) })
        : [];
    }
    return this.roleRepo.save(role);
  }

  async remove(id: number) {
    await this.roleRepo.delete(id);
    return { success: true };
  }
}

