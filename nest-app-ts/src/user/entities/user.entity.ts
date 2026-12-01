import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToMany, JoinTable } from 'typeorm';
import { Role } from '../../role/entities/role.entity.js';

@Entity('user') // 表名 user
export class User {
	@PrimaryGeneratedColumn('uuid')
	id: string;

	// 登录账号，唯一，不能重复
	@Column({ unique: true, comment: '登录账号' })
	account: string;

	// 密码：存bcrypt密文，不要明文
	@Column({ comment: '密码密文' })
	password: string;

	@Column({ comment: '用户名' })
	name: string;

	// User <-> Role 多对多
	@ManyToMany(() => Role)
	@JoinTable({ name: 'user_role' })
	roles: Role[];

	// 自动生成创建时间
	@CreateDateColumn({ comment: '创建时间' })
	createAt: Date;

	// 自动更新：修改这条数据时自动刷新时间
	@UpdateDateColumn({ comment: '更新时间' })
	updateAt: Date;
}
