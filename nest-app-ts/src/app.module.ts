import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UserModule } from './user/user.module.js';
import { User } from './user/entities/user.entity.js';
import { PermissionModule } from './permission/permission.module.js';
import { Permission } from './permission/entities/permission.entity.js';
import { RoleModule } from './role/role.module.js';
import { Role } from './role/entities/role.entity.js';
import { AuthModule } from './auth/auth.module.js';
import { ProductModule } from './product/product.module.js';
import { Product } from './product/entities/product.entity.js';

@Module({
  imports: [
    // 全局开启配置模块，自动读取根目录 .env
    ConfigModule.forRoot({
      isGlobal: true, // 全局可用，其他模块不用重复导入
    }),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn:  '1d', // process.env.JWT_EXPIRES_IN as unknown as number
      },
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      synchronize: true, // ⚠️开发环境用！生产一定要关掉，用迁移
      logging: true, // 打印sql，调试方便
      entities: [User, Role, Permission, Product],
    }),
    UserModule,
    PermissionModule,
    RoleModule,
    AuthModule,
    ProductModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
