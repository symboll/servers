import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity.js';
import { Role } from '../role/entities/role.entity.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';


@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(Role)
    private readonly roleRepo: Repository<Role>,
  ) { }

  async create(createUserDto: CreateUserDto) {
    const hashPwd = await bcrypt.hash(createUserDto.password, 10);

    let roles: Role[] = [];
    // 如果传了roles数组
    if (createUserDto.roles && createUserDto.roles.length > 0) {
      roles = await this.roleRepo.findBy({
        id: In(createUserDto.roles)
      });
      // 简单校验：传入的id是否全部存在
      if (roles.length !== createUserDto.roles.length) {
        throw new BadRequestException('存在无效角色ID');
      }
    }

    const user = this.userRepo.create({
      account: createUserDto.account,
      name: createUserDto.name,
      password: hashPwd,
      roles, // 赋值查到的Role实体数组
    });
    const saved = await this.userRepo.save(user);

    return {
      statusCode: 200,
      message: '创建成功',
      data: { id: saved.id }
    };
  }

  async findAll() {
    // relations 关联查询权限
    const list = await this.userRepo.find({
      relations: {
        roles: {
          permissions: true
        }
      }
    });
    return list.map(item => {
      const { password, ...rest } = item;
      return rest;
    });
  }

  async findById(id: string) {
    const user = await this.userRepo.findOne({
      where: { id },
      relations: {
        roles: {
          permissions: true
        }
      }
    });
    if (!user) return null;
    const { password, ...rest } = user;
    return rest;
  }

  /**
   * 给auth使用
   * @param account
   * @returns
   */
  async findOneByAccount(account: string) {
    return this.userRepo.findOne({
      where: { account },
      relations: {
        roles: {
          permissions: true,
        },
      },
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.userRepo.findOne({
      where: { id },
      relations: {
        roles: {
          permissions: true
        }
      }
    });
    if (!user) {
      throw new NotFoundException('用户不存在');
    }

    // 2. 处理角色（如果传了roles数组）
    if (updateUserDto.roles !== undefined) {
      // 传空数组代表：清空该用户所有角色
      if (updateUserDto.roles.length > 0) {
        const roleList = await this.roleRepo.findBy({
          id: In(updateUserDto.roles),
        });
        // 校验是否有无效角色id
        if (roleList.length !== updateUserDto.roles.length) {
          throw new BadRequestException('存在无效角色ID');
        }
        user.roles = roleList;
      } else {
        // roles: [] 清空角色
        user.roles = [];
      }
    }

    // 账户名 不可更新
    // if (updateUserDto.account) user.account = updateUserDto.account;
    if (updateUserDto.name) user.name = updateUserDto.name;

    // 4. 如果传了新密码，加密
    if (updateUserDto.password) {
      user.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    // 5. 保存，自动更新普通字段 + 中间表角色关联
    await this.userRepo.save(user);

    return {
      statusCode: 200,
      message: '更新成功',
    };
  }

  async remove(id: string) {
    await this.userRepo.delete(id);
    return { success: true };
  }
}

