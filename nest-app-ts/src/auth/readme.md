### 方式 A：单个接口加
```
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Get('list')
@UseGuards(JwtAuthGuard)
findAll() {
  return this.userService.findAll();
}
```

### 方式 B：整个 Controller 全部接口都要登录
```
@Controller('user')
@UseGuards(JwtAuthGuard)
export class UserController {
}
```
### 方式 C：全局注册（所有接口默认需要登录，少数接口放开）
```
import { JwtAuthGuard } from './auth/jwt-auth.guard.js';
import { APP_GUARD } from '@nestjs/core';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.registerGlobalFilter(new AllExceptionFilter());
  await app.listen(3000);
}
```
