import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { PostController } from './post.controller';
import { PostService } from './post.service';
import { AuthModule } from 'src/auth/auth.module';
import { LoggerMiddleware } from 'src/common/middleware/logger.middleware';

@Module({
  controllers: [PostController],
  providers: [PostService],
})
export class PostModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware) // attach middleware
      .forRoutes(
        { path: 'posts', method: RequestMethod.GET }
      ); // apply to all routes in this controller
  }
}
