import { Injectable, NestInterceptor, ExecutionContext } from '@nestjs/common';
import { map } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(_: ExecutionContext, next) {
    return next.handle().pipe(
      map(data => ({
        success: true,
        data,
      })),
    );
  }
}
