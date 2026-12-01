// src/role/entities/role.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToMany, JoinTable } from 'typeorm';
import { Permission } from '../../permission/entities/permission.entity.js';

@Entity('role')
export class Role {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, comment: '角色标识，英文，如 admin、normal、guest' })
  key: string;

  @Column({ comment: '角色名称，中文：超级管理员、普通用户' })
  name: string;

  @Column({ nullable: true, comment: '备注' })
  remark: string;

  // 多对多：角色关联权限
  @ManyToMany(() => Permission)
  @JoinTable({
    name: 'role_permission', // 自动生成的中间表名字
  })
  permissions: Permission[];

  @CreateDateColumn()
  createAt: Date;
  @UpdateDateColumn()
  updateAt: Date;
}

