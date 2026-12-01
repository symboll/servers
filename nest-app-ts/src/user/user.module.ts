import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserService } from './user.service.js';
import { UserController } from './user.controller.js';
import { User } from './entities/user.entity.js';
import { Role } from '../role/entities/role.entity.js';


@Module({
  imports: [
    TypeOrmModule.forFeature([User, Role])], // 注册这个实体
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService]
})
export class UserModule {}
