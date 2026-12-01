import { Module } from '@nestjs/common';
import { PermissionService } from './permission.service.js';
import { PermissionController } from './permission.controller.js';
import { Permission } from './entities/permission.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    // 在这里注册实体！TypeORM 才会生成 Repository
    TypeOrmModule.forFeature([Permission])
  ],
  controllers: [PermissionController],
  providers: [PermissionService],
})
export class PermissionModule {}
