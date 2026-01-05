import { Catch, ExceptionFilter, HttpException } from '@nestjs/common';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse();

    res.status(exception.getStatus()).json({
      success: false,
      message: exception.message,
    });
  }
}
