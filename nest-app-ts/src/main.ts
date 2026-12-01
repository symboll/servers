import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { AllExceptionFilter } from './common/filters/all-exception.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // 自动剔除 DTO 没有定义的字段（推荐开）
    transform: true, // 自动把 plain 对象转成 DTO 实例
  }));

  app.useGlobalFilters(new AllExceptionFilter());

  // swagger 配置
  const config = new DocumentBuilder()
    .setTitle('电商后台API')
    .setDescription('商品、用户等接口文档')
    .setVersion('1.0.0')
    .addBearerAuth() // 加上JWT授权框，正好适配你现在的JWT权限
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  const port = process.env.PORT ?? 3000
  await app.listen(port);
  console.log(`swagger地址：http://localhost:${port}/api`);
}
await bootstrap();
