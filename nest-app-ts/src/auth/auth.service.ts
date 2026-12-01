import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserService } from '../user/user.service.js';

@Injectable()
export class AuthService {
	constructor(
		private readonly userService: UserService,
		private readonly jwtService: JwtService,
	) { }

	// 校验密码用（登录接口会用到）
	async verifyPassword(plainPwd: string, hashPwd: string) {
		return bcrypt.compare(plainPwd, hashPwd);
	}

	/**
	 * 登录
	 * @param account
	 * @param password
	 * @returns
	 */
	async login(account: string, password: string) {
		// 查询用户，连带角色、权限一起查
		const user = await this.userService.findOneByAccount(account);
		if (!user) {
			throw new UnauthorizedException('账号或者密码错误');
		}

		// 校验密码
		const isOk = await bcrypt.compare(password, user.password);
		if (!isOk) {
			throw new UnauthorizedException('账号或者密码错误');
		}

		// 组装payload，把权限放进去
		const payload = {
			sub: user.id,
			account: user.account,
			name: user.name,
			roles: user.roles?.map(r => r.key),
			permissions: user.roles?.flatMap(r => r.permissions?.map(p => p.code) ?? []),
		};

		// 生成token
		const token = await this.jwtService.signAsync(payload);

		return {
			token,
			// userInfo: {
			// 	id: user.id,
			// 	account: user.account,
			// 	name: user.name,
			// 	roles: user.roles,
			// },
		};
	}

	/**
	 * 注册账户
	 */
	async register () {

	}

	// 创建子账户
}
