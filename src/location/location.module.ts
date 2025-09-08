import { Module } from '@nestjs/common';
import { AuthTokenService } from 'src/auth-token/auth-token.service';
import { AuthorizationRequestMakerModule } from 'src/common/maker/authorization-request.maker.module';
import { DatabaseModule } from 'src/database/database.module';
import { LocationController } from './location.controller';
import { LocationService } from './location.service';

@Module({
  imports: [DatabaseModule, AuthorizationRequestMakerModule],
  providers: [LocationService, AuthTokenService],
  controllers: [LocationController],
})
export class LocationModule {}
