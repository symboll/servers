import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    super({
      // 从 header 拿 Bearer token
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      //   secretOrKey: configService.get<string>('JWT_SECRET'),
      secretOrKey: process.env.JWT_SECRET!,
    });
  }

  // token 校验成功自动执行，返回的值就是 req.user
  async validate(payload: any) {
    // payload 就是你登录时 jwt.sign 的内容：sub、account、roles、permissions
    return {
      id: payload.sub,
      account: payload.account,
      name: payload.name,
      roles: payload.roles,
      permissions: payload.permissions,
    };
  }
}
