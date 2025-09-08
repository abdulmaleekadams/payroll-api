import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { RouteLoggerService } from "./route-logger.service";

@Module({
  providers: [RouteLoggerService],
  exports: [RouteLoggerService],
})
export class RouteLoggerModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RouteLoggerService).forRoutes("*");
  }
}
