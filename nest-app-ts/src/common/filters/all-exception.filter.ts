import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';
import { Response } from 'express';

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    // 1. 业务主动抛出的 HttpException（DTO校验、throw BadRequestException）
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const resData = exception.getResponse();
      response.status(status).json(resData);
      return;
    }

    // 2. TypeORM 数据库异常（唯一键冲突、SQL报错、字段截断等）
    if (exception instanceof QueryFailedError) {
      // 控制台打印完整错误，方便后端排查
      console.error('【数据库异常】', exception);

      // 对外返回友好提示，不暴露SQL、字段
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        statusCode: 500,
        message: '数据操作失败，请检查内容或联系管理员',
      });
    }

    // 3. 其余未知异常
    console.error('【未知异常】', exception);
    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: 500,
      message: '服务器内部错误，请稍后重试',
    });
  }
}
